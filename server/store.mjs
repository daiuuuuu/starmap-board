import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import share from '../share-core.js';
import { validateBoard, validateRev } from './validate.mjs';

const BOARD_ID = 'main';
export const MAX_BOARD_BYTES = 1_500_000;

export class BoardTooLargeError extends Error {
  constructor() {
    super('board is too large');
    this.name = 'BoardTooLargeError';
    this.status = 413;
    this.code = 'board_too_large';
  }
}

export class BoardStore {
  constructor({ dataDir, seedPath, keepHistory = 2000 }) {
    this.dataDir = path.resolve(dataDir);
    this.seedPath = path.resolve(seedPath);
    this.keepHistory = keepHistory;
    fs.mkdirSync(this.dataDir, { recursive: true });
    this.dbPath = path.join(this.dataDir, 'board.sqlite');
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA synchronous = NORMAL;
      PRAGMA busy_timeout = 2500;
      CREATE TABLE IF NOT EXISTS boards (
        id TEXT PRIMARY KEY,
        revision INTEGER NOT NULL,
        board_json TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS board_revisions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        board_id TEXT NOT NULL,
        revision INTEGER NOT NULL,
        board_json TEXT NOT NULL,
        conflicts_json TEXT NOT NULL DEFAULT '[]',
        created_at TEXT NOT NULL,
        UNIQUE (board_id, revision)
      );
    `);
    this.getCurrentStatement = this.db.prepare(
      'SELECT b.revision, b.board_json, b.updated_at, COALESCE(r.conflicts_json, \'[]\') AS conflicts_json FROM boards b LEFT JOIN board_revisions r ON r.board_id = b.id AND r.revision = b.revision WHERE b.id = ?'
    );
    this._seedIfEmpty();
  }

  _seedIfEmpty() {
    const current = this.getCurrentStatement.get(BOARD_ID);
    if (current) return;
    const seed = JSON.parse(fs.readFileSync(this.seedPath, 'utf8'));
    const board = validateBoard(seed);
    const now = new Date().toISOString();
    this.db.exec('BEGIN IMMEDIATE');
    try {
      this.db.prepare('INSERT INTO boards (id, revision, board_json, updated_at) VALUES (?, ?, ?, ?)')
        .run(BOARD_ID, 1, JSON.stringify(board), now);
      this.db.prepare('INSERT INTO board_revisions (board_id, revision, board_json, conflicts_json, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(BOARD_ID, 1, JSON.stringify(board), '[]', now);
      this.db.exec('COMMIT');
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }

  getCurrent() {
    const row = this.getCurrentStatement.get(BOARD_ID);
    if (!row) throw new Error('board is not initialised');
    return {
      revision: row.revision,
      board: JSON.parse(row.board_json),
      updatedAt: row.updated_at,
      conflicts: JSON.parse(row.conflicts_json || '[]')
    };
  }

  getRevision(revision) {
    const row = this.db.prepare('SELECT revision, board_json, conflicts_json, created_at FROM board_revisions WHERE board_id = ? AND revision = ?')
      .get(BOARD_ID, revision);
    if (!row) return null;
    return {
      revision: row.revision,
      board: JSON.parse(row.board_json),
      conflicts: JSON.parse(row.conflicts_json || '[]'),
      createdAt: row.created_at
    };
  }

  /**
   * Save a client snapshot. If the client's base is older than current, the
   * server merges both edits against the stored base snapshot. Returns
   * stale:true only when the base revision is older than retained history.
   */
  save(baseRevision, localBoard) {
    validateRev(baseRevision);
    const board = validateBoard(localBoard);
    const serializedLocal = JSON.stringify(board);
    if (Buffer.byteLength(serializedLocal, 'utf8') > MAX_BOARD_BYTES) throw new BoardTooLargeError();
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const current = this.getCurrent();
      if (share.boardsEqual(board, current.board)) {
        this.db.exec('COMMIT');
        return {
          stale: false, merged: baseRevision !== current.revision,
          revision: current.revision, board: current.board, conflicts: [],
          updatedAt: current.updatedAt, unchanged: true
        };
      }
      let mergedBoard = board;
      let conflicts = [];
      let merged = baseRevision !== current.revision;
      if (merged) {
        const baseRow = this.getRevision(baseRevision);
        if (!baseRow) {
          this.db.exec('ROLLBACK');
          return {
            stale: true, revision: current.revision, board: current.board,
            conflicts: [], updatedAt: current.updatedAt
          };
        }
        const result = share.threeWayMerge(baseRow.board, board, current.board);
        mergedBoard = validateBoard(result.board);
        conflicts = result.conflicts;
      }
      const serialized = JSON.stringify(mergedBoard);
      if (Buffer.byteLength(serialized, 'utf8') > MAX_BOARD_BYTES) throw new BoardTooLargeError();
      const revision = current.revision + 1;
      const now = new Date().toISOString();
      this.db.prepare('UPDATE boards SET revision = ?, board_json = ?, updated_at = ? WHERE id = ?')
        .run(revision, serialized, now, BOARD_ID);
      this.db.prepare('INSERT INTO board_revisions (board_id, revision, board_json, conflicts_json, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(BOARD_ID, revision, serialized, JSON.stringify(conflicts), now);
      this.db.prepare('DELETE FROM board_revisions WHERE board_id = ? AND revision < ?').run(BOARD_ID, Math.max(1, revision - this.keepHistory));
      this.db.exec('COMMIT');
      return { stale: false, merged, revision, board: mergedBoard, conflicts, updatedAt: now };
    } catch (error) {
      try { this.db.exec('ROLLBACK'); } catch (rollbackError) { /* already rolled back */ }
      throw error;
    }
  }

  listRevisions(limit = 30) {
    return this.db.prepare('SELECT revision, conflicts_json, created_at, LENGTH(board_json) AS bytes FROM board_revisions WHERE board_id = ? ORDER BY revision DESC LIMIT ?')
      .all(BOARD_ID, limit)
      .map((row) => ({
        revision: row.revision,
        conflicts: JSON.parse(row.conflicts_json || '[]'),
        createdAt: row.created_at,
        bytes: row.bytes
      }));
  }

  restoreRevision(revision) {
    const target = this.getRevision(revision);
    if (!target) throw new Error(`revision ${revision} was not found`);
    const board = validateBoard(target.board);
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const current = this.getCurrent();
      const next = current.revision + 1;
      const now = new Date().toISOString();
      const serialized = JSON.stringify(board);
      this.db.prepare('UPDATE boards SET revision = ?, board_json = ?, updated_at = ? WHERE id = ?')
        .run(next, serialized, now, BOARD_ID);
      this.db.prepare('INSERT INTO board_revisions (board_id, revision, board_json, conflicts_json, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(BOARD_ID, next, serialized, '[]', now);
      this.db.exec('COMMIT');
      return { revision: next, board, updatedAt: now };
    } catch (error) {
      try { this.db.exec('ROLLBACK'); } catch (rollbackError) { /* already rolled back */ }
      throw error;
    }
  }

  close() {
    this.db.close();
  }
}

function loadOrCreateKeyFile(dataDir, filename, explicitKey) {
  const dir = path.resolve(dataDir);
  fs.mkdirSync(dir, { recursive: true });
  if (explicitKey && String(explicitKey).trim()) return String(explicitKey).trim();
  const keyPath = path.join(dir, filename);
  if (fs.existsSync(keyPath)) {
    const stored = fs.readFileSync(keyPath, 'utf8').trim();
    if (stored) return stored;
  }
  const key = crypto.randomBytes(28).toString('base64url');
  fs.writeFileSync(keyPath, key + '\n', { encoding: 'utf8', mode: 0o600 });
  return key;
}

/** The edit key keeps the original access-key.txt name for the first shared link. */
export function loadOrCreateAccessKey(dataDir, explicitKey) {
  return loadOrCreateKeyFile(dataDir, 'access-key.txt', explicitKey);
}

export function loadOrCreateViewKey(dataDir, explicitKey) {
  return loadOrCreateKeyFile(dataDir, 'view-key.txt', explicitKey);
}
