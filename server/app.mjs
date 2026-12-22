import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { BoardStore, BoardTooLargeError, loadOrCreateAccessKey, loadOrCreateViewKey } from './store.mjs';
import { ValidationError, validateBoard, validateRev } from './validate.mjs';

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(SERVER_DIR, '..');
const DEFAULT_DATA_DIR = path.join(SERVER_DIR, 'data');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};
const PUBLIC_FILES = new Set(['/index.html', '/styles.css', '/app.js', '/share-core.js', '/config.js']);
const PUBLIC_ASSET = /^\/assets\/(?:favicon\.svg|fonts\/[A-Za-z0-9._-]+)$/;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(res, status, body, extraHeaders = {}) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(text),
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(text);
}

function readJson(req, limit = 2_000_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let tooBig = false;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        tooBig = true;
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (tooBig) return reject(new HttpError(413, 'request body is too large'));
      try {
        if (size === 0) return reject(new HttpError(400, 'request body is required'));
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (error) {
        reject(new HttpError(400, 'invalid JSON'));
      }
    });
    req.on('error', () => reject(new HttpError(400, 'request aborted')));
  });
}

function resolvePublicFile(projectRoot, pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch (error) { return null; }
  if (decoded === '/') decoded = '/index.html';
  if (!PUBLIC_FILES.has(decoded) && !PUBLIC_ASSET.test(decoded)) return null;
  const absolute = path.resolve(projectRoot, `.${decoded}`);
  if (!absolute.startsWith(projectRoot + path.sep)) return null;
  return absolute;
}

export function createBoardApp(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || PROJECT_ROOT);
  const dataDir = path.resolve(options.dataDir || DEFAULT_DATA_DIR);
  const seedPath = path.resolve(options.seedPath || process.env.STARMAP_SEED_PATH || path.join(SERVER_DIR, 'seed-board.json'));
  const keepHistory = options.keepHistory || 2000;
  const store = new BoardStore({ dataDir, seedPath, keepHistory });
  const accessKey = String(options.key || loadOrCreateAccessKey(dataDir, process.env.STARMAP_KEY)).trim();
  const viewKey = String(options.viewKey || process.env.STARMAP_VIEW_KEY || loadOrCreateViewKey(dataDir)).trim();
  if (viewKey === accessKey) throw new Error('viewKey must be different from the edit key');
  const allowedOrigins = options.allowedOrigins
    ?? (process.env.STARMAP_ALLOWED_ORIGINS || '*').split(',').map((item) => item.trim()).filter(Boolean);
  const allowAllOrigins = allowedOrigins === '*' || (Array.isArray(allowedOrigins) && allowedOrigins.includes('*'));
  const allowedList = Array.isArray(allowedOrigins) ? allowedOrigins : [];
  const keyBuffer = Buffer.from(accessKey, 'utf8');
  const viewKeyBuffer = Buffer.from(viewKey, 'utf8');
  const log = options.log || (() => {});

  function originAllowed(origin) {
    if (!origin) return false;
    return allowAllOrigins || allowedList.includes(origin);
  }

  function baseHeaders(req) {
    const headers = {
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer'
    };
    if (originAllowed(req.headers.origin)) {
      headers['Access-Control-Allow-Origin'] = allowAllOrigins ? '*' : req.headers.origin;
      if (!allowAllOrigins) headers.Vary = 'Origin';
    }
    return headers;
  }

  function keyRole(req) {
    const supplied = Buffer.from(String(req.headers['x-board-key'] || ''), 'utf8');
    if (supplied.length === keyBuffer.length && crypto.timingSafeEqual(supplied, keyBuffer)) return 'edit';
    if (supplied.length === viewKeyBuffer.length && crypto.timingSafeEqual(supplied, viewKeyBuffer)) return 'view';
    return null;
  }

  function handleApi(req, res, pathname, base) {
    if (req.method === 'OPTIONS') {
      if (req.headers.origin && !originAllowed(req.headers.origin)) return json(res, 403, { error: 'origin is not allowed' }, base);
      res.writeHead(204, {
        ...base,
        'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, X-Board-Key, Accept',
        'Access-Control-Max-Age': '600'
      });
      return res.end();
    }
    if (pathname === '/api/health' && req.method === 'GET') {
      return json(res, 200, {
        ok: true, service: 'starmap-board', version: 1, time: new Date().toISOString()
      }, base);
    }
    if (!pathname.startsWith('/api/')) return false;
    const role = keyRole(req);
    if (!role) return json(res, 401, { error: 'unauthorized' }, base);

    if (pathname === '/api/board') {
      if (req.method === 'GET') {
        const current = store.getCurrent();
        return json(res, 200, { ...current, role, serverTime: new Date().toISOString() }, base);
      }
      if (req.method === 'PUT') {
        if (role !== 'edit') return json(res, 403, { error: 'read_only' }, base);
        return readJson(req).then((body) => {
          if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'invalid request');
          if (Object.keys(body).some((key) => !['baseRevision', 'board'].includes(key))) throw new HttpError(400, 'unknown request field');
          const baseRevision = validateRev(body.baseRevision);
          const incoming = validateBoard(body.board);
          const saved = store.save(baseRevision, incoming);
          if (saved.stale) return json(res, 409, { error: 'stale_base', ...saved }, base);
          return json(res, 200, saved, base);
        }).catch((error) => {
          if (error instanceof BoardTooLargeError) return json(res, 413, { error: 'board_too_large', message: error.message }, base);
          if (error instanceof ValidationError) return json(res, 400, { error: 'invalid_board', message: error.message }, base);
          if (error instanceof HttpError) return json(res, error.status, { error: error.message }, base);
          log('save error', error && error.message);
          if (!res.headersSent) return json(res, 500, { error: 'save_failed' }, base);
        });
      }
      res.setHeader('Allow', 'GET, PUT, OPTIONS');
      return json(res, 405, { error: 'method_not_allowed' }, base);
    }
    if (pathname === '/api/revisions' && req.method === 'GET') {
      if (role !== 'edit') return json(res, 403, { error: 'read_only' }, base);
      return json(res, 200, { revisions: store.listRevisions(50) }, base);
    }
    return json(res, 404, { error: 'not_found' }, base);
  }

  function handleStatic(req, res, pathname, base) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { ...base, Allow: 'GET, HEAD' });
      return res.end();
    }
    const file = resolvePublicFile(projectRoot, pathname);
    if (!file) {
      res.writeHead(404, { ...base, 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    fs.stat(file, (error, stat) => {
      if (error || !stat.isFile()) {
        res.writeHead(404, { ...base, 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Not found');
      }
      const extension = path.extname(file).toLowerCase();
      const cache = pathname.includes('/assets/fonts/') || pathname.endsWith('.woff2')
        ? 'public, max-age=31536000, immutable'
        : 'no-cache';
      res.writeHead(200, {
        ...base,
        'Content-Type': MIME[extension] || 'application/octet-stream',
        'Content-Length': stat.size,
        'Cache-Control': cache
      });
      if (req.method === 'HEAD') return res.end();
      const stream = fs.createReadStream(file);
      stream.on('error', () => res.destroy());
      stream.pipe(res);
    });
  }

  const server = http.createServer((req, res) => {
    const started = Date.now();
    let status = 500;
    res.on('finish', () => {
      status = res.statusCode;
      if (!pathnameGetsHealth(req.url)) log(`${req.method} ${req.url} ${status} ${Date.now() - started}ms`);
    });
    function pathnameGetsHealth(raw) { return raw && raw.startsWith('/api/health'); }
    let parsed;
    try {
      parsed = new URL(req.url, 'http://localhost');
    } catch (error) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Bad request');
    }
    const pathname = parsed.pathname;
    const base = baseHeaders(req);
    try {
      if (pathname.startsWith('/api/')) {
        handleApi(req, res, pathname, base);
        return;
      }
      handleStatic(req, res, pathname, base);
    } catch (error) {
      log('request error', error && error.stack);
      if (!res.headersSent) json(res, 500, { error: 'internal_error' }, base);
    }
  });

  async function close() {
    await new Promise((resolve) => server.close(resolve));
    store.close();
  }

  return { server, store, accessKey, viewKey, dataDir, close };
}

export function startBoardServer(options = {}) {
  const app = createBoardApp(options);
  const host = options.host || process.env.STARMAP_HOST || '127.0.0.1';
  const port = Number(options.port ?? process.env.STARMAP_PORT ?? 8787);
  return new Promise((resolve, reject) => {
    app.server.once('error', reject);
    app.server.listen(port, host, () => {
      const address = app.server.address();
      const publicOrigin = options.publicOrigin || process.env.STARMAP_PUBLIC_ORIGIN || `http://127.0.0.1:${address.port}`;
      resolve({
        ...app,
        host, port: address.port,
        url: publicOrigin.replace(/\/+$/, ''),
        localUrl: `http://127.0.0.1:${address.port}/#key=${encodeURIComponent(app.accessKey)}`,
        localViewUrl: `http://127.0.0.1:${address.port}/#key=${encodeURIComponent(app.viewKey)}`
      });
    });
  });
}
