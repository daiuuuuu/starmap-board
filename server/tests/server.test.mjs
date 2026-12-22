import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startBoardServer } from '../app.mjs';
import share from '../../share-core.js';

const KEY = 'test-board-key';
const clone = (value) => JSON.parse(JSON.stringify(value));
const FIXTURE_SEED = path.join(import.meta.dirname, 'fixture-board.json');

async function withServer(fn, extra = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'starmap-server-test-'));
  const app = await startBoardServer({ port: 0, dataDir: dir, key: KEY, seedPath: FIXTURE_SEED, log: () => {}, ...extra });
  try {
    return await fn(app);
  } finally {
    await app.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

async function boardRequest(app, options = {}) {
  return fetch(`${app.url}/api/board`, {
    ...options,
    headers: { 'X-Board-Key': KEY, 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
}

async function readBoard(app) {
  const response = await boardRequest(app);
  assert.equal(response.status, 200);
  return response.json();
}

async function save(app, baseRevision, board, key = KEY) {
  const response = await boardRequest(app, { method: 'PUT', headers: { 'X-Board-Key': key }, body: JSON.stringify({ baseRevision, board }) });
  return { status: response.status, data: await response.json() };
}

test('shared server: auth, health, and a private static allowlist', async () => {
  await withServer(async (app) => {
    assert.equal((await fetch(`${app.url}/api/health`)).status, 200);
    assert.equal((await fetch(`${app.url}/api/board`)).status, 401);
    assert.equal((await fetch(`${app.url}/api/board`, { headers: { 'X-Board-Key': 'wrong' } })).status, 401);
    const first = await readBoard(app);
    assert.equal(first.role, 'edit');
    assert.equal(first.revision, 1);
    assert.equal(first.board.groups.length, 3);
    assert.equal(first.board.archivedGroups.length, 0);
    assert.equal(first.board.groups.flatMap((group) => group.tasks.flatMap((task) => task.nodes)).length, 39);
    for (const secretPath of ['/server/data/access-key.txt', '/server/data/board.sqlite', '/server/app.mjs', '/server/seed-board.json', '/.impeccable/config.local.json', '/package.json']) {
      assert.equal((await fetch(`${app.url}${secretPath}`)).status, 404, secretPath);
    }
    const index = await fetch(`${app.url}/`);
    assert.equal(index.status, 200);
    assert.match(await index.text(), /sharedGate/);
    const script = await fetch(`${app.url}/share-core.js`);
    assert.equal(script.status, 200);
    assert.match(script.headers.get('content-type') || '', /javascript/);

    // The view link can read the same board (role=view) but can never write.
    const viewResponse = await fetch(`${app.url}/api/board`, { headers: { 'X-Board-Key': app.viewKey } });
    assert.equal(viewResponse.status, 200);
    const viewBoard = await viewResponse.json();
    assert.equal(viewBoard.role, 'view');
    assert.deepEqual(viewBoard.board, first.board);
    const viewWrite = await save(app, first.revision, first.board, app.viewKey);
    assert.equal(viewWrite.status, 403);
    assert.equal(viewWrite.data.error, 'read_only');
    const viewRevisions = await fetch(`${app.url}/api/revisions`, { headers: { 'X-Board-Key': app.viewKey } });
    assert.equal(viewRevisions.status, 403);
    assert.equal((await readBoard(app)).revision, 1);
    assert.notEqual(app.viewKey, app.accessKey);
  });
});

test('shared server: saves persist and different fields merge across stale base revisions', async () => {
  await withServer(async (app) => {
    const first = await readBoard(app);
    const localA = clone(first.board);
    localA.groups[0].summary = 'A 改了分组说明';
    const savedA = await save(app, first.revision, localA);
    assert.equal(savedA.status, 200);
    assert.equal(savedA.data.revision, first.revision + 1);
    assert.equal(savedA.data.merged, false);
    assert.equal(savedA.data.board.groups[0].summary, 'A 改了分组说明');
    assert.deepEqual(savedA.data.conflicts, []);

    const localB = clone(first.board);
    localB.groups[0].tasks[0].nodes[0].name = 'B 改了节点名';
    localB.groups[0].tasks[0].nodes[0].links = 'https://example.com/a\nhttps://example.com/b';
    const savedB = await save(app, first.revision, localB);
    assert.equal(savedB.status, 200);
    assert.equal(savedB.data.merged, true);
    assert.deepEqual(savedB.data.conflicts, []);
    assert.equal(savedB.data.board.groups[0].summary, 'A 改了分组说明');
    assert.equal(savedB.data.board.groups[0].tasks[0].nodes[0].name, 'B 改了节点名');
    assert.equal(savedB.data.revision, first.revision + 2);
    const current = await readBoard(app);
    assert.equal(current.revision, savedB.data.revision);
    assert.equal(current.board.groups[0].tasks[0].nodes[0].links, 'https://example.com/a\nhttps://example.com/b');
    const noOp = await save(app, current.revision, current.board);
    assert.equal(noOp.status, 200);
    assert.equal(noOp.data.unchanged, true);
    assert.equal(noOp.data.revision, current.revision);
  });
});

test('shared server: additions and concurrent status changes both survive a merge', async () => {
  await withServer(async (app) => {
    const base = await readBoard(app);
    const localA = clone(base.board);
    const nodes = localA.groups[0].tasks[0].nodes;
    const extra = clone(nodes[0]);
    extra.id = 'n-extra-concurrent';
    extra.name = '并发新增节点';
    extra.status = 'todo';
    extra.deps = [];
    extra.pos = { w: [500, 400] };
    nodes.push(extra);
    const savedA = await save(app, base.revision, localA);
    assert.equal(savedA.status, 200);
    assert.equal(savedA.data.board.groups[0].tasks[0].nodes.length, nodes.length);

    const localB = clone(base.board);
    localB.groups[0].tasks[0].nodes[1].status = 'blocked';
    localB.groups[0].tasks[0].nodes[1].updatedAt = '2030-01-01 00:00';
    const savedB = await save(app, base.revision, localB);
    assert.equal(savedB.status, 200);
    assert.equal(savedB.data.merged, true);
    assert.deepEqual(savedB.data.conflicts, []);
    const mergedNodes = savedB.data.board.groups[0].tasks[0].nodes;
    assert.equal(mergedNodes.some((node) => node.id === 'n-extra-concurrent'), true);
    assert.equal(mergedNodes.find((node) => node.id === 'n-interview').status, 'blocked');
    assert.equal(mergedNodes.length, nodes.length + 0);
  });
});

test('shared server: a same-field conflict is reported and the newest save wins', async () => {
  await withServer(async (app) => {
    const base = await readBoard(app);
    const localA = clone(base.board);
    localA.groups[0].summary = '同一句 A 版本';
    const savedA = await save(app, base.revision, localA);
    assert.equal(savedA.status, 200);
    const localB = clone(base.board);
    localB.groups[0].summary = '同一句 B 版本';
    const savedB = await save(app, base.revision, localB);
    assert.equal(savedB.status, 200);
    assert.equal(savedB.data.merged, true);
    assert.equal(savedB.data.board.groups[0].summary, '同一句 B 版本');
    assert.ok(savedB.data.conflicts.some((item) => item.endsWith('.summary')));
    const current = await readBoard(app);
    assert.equal(current.board.groups[0].summary, '同一句 B 版本');
    assert.ok(current.conflicts.some((item) => item.endsWith('.summary')));
  });
});

test('shared server: malformed or out-of-shape boards are rejected without changing the revision', async () => {
  await withServer(async (app) => {
    const base = await readBoard(app);
    const before = base.revision;
    const invalidStatus = clone(base.board);
    invalidStatus.groups[0].tasks[0].nodes[0].status = 'unknown';
    let response = await save(app, base.revision, invalidStatus);
    assert.equal(response.status, 400);
    assert.equal(response.data.error, 'invalid_board');

    const extraRoot = clone(base.board);
    extraRoot.extra = 'nope';
    response = await save(app, base.revision, extraRoot);
    assert.equal(response.status, 400);

    const extraNodeField = clone(base.board);
    extraNodeField.groups[0].tasks[0].nodes[0].script = '<script>';
    response = await save(app, base.revision, extraNodeField);
    assert.equal(response.status, 400);

    const noGroups = clone(base.board);
    noGroups.groups = [];
    response = await save(app, base.revision, noGroups);
    assert.equal(response.status, 400);
    assert.equal((await readBoard(app)).revision, before);
    const tooBig = await fetch(`${app.url}/api/board`, {
      method: 'PUT', headers: { 'X-Board-Key': KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ baseRevision: base.revision, board: base.board, huge: 'x'.repeat(2_100_000) })
    });
    assert.equal(tooBig.status, 413);

    // A valid-shaped but oversized board must get an explicit board_too_large
    // response instead of a generic 500 that the client would retry forever.
    const oversizedBoard = clone(base.board);
    const template = oversizedBoard.groups[0].tasks[0].nodes[0];
    for (let index = 0; index < 750; index += 1) {
      const extra = clone(template);
      extra.id = `n-bulk-${index}`;
      extra.name = `bulk-${index}`;
      extra.desc = 'x'.repeat(2000);
      extra.deps = [];
      oversizedBoard.groups[0].tasks[0].nodes.push(extra);
    }
    const oversizedResponse = await fetch(`${app.url}/api/board`, {
      method: 'PUT', headers: { 'X-Board-Key': KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ baseRevision: base.revision, board: oversizedBoard })
    });
    const oversizedBody = await oversizedResponse.json();
    assert.equal(oversizedResponse.status, 413);
    assert.equal(oversizedBody.error, 'board_too_large');
    assert.equal((await readBoard(app)).revision, before);
  });
});

test('shared server: CORS preflight can be restricted to the GitHub Pages origin', async () => {
  await withServer(async (app) => {
    let response = await fetch(`${app.url}/api/board`, {
      method: 'OPTIONS',
      headers: { Origin: 'https://team.github.io', 'Access-Control-Request-Method': 'PUT', 'Access-Control-Request-Headers': 'Content-Type, X-Board-Key' }
    });
    assert.equal(response.status, 204);
    assert.equal(response.headers.get('access-control-allow-origin'), 'https://team.github.io');
    assert.match(response.headers.get('access-control-allow-headers') || '', /X-Board-Key/);
    response = await fetch(`${app.url}/api/board`, { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } });
    assert.equal(response.status, 403);
    assert.equal(response.headers.get('access-control-allow-origin'), null);
  }, { allowedOrigins: ['https://team.github.io'] });
});

test('shared server: history can be listed and restored as a new revision', async () => {
  await withServer(async (app) => {
    const base = await readBoard(app);
    const local = clone(base.board);
    local.groups[0].summary = '稍后会被恢复掉';
    const saved = await save(app, base.revision, local);
    assert.equal(saved.status, 200);
    const revisions = app.store.listRevisions(10);
    assert.equal(revisions[0].revision, saved.data.revision);
    assert.equal(revisions.some((item) => item.revision === base.revision), true);
    const restored = app.store.restoreRevision(base.revision);
    assert.equal(restored.revision, saved.data.revision + 1);
    assert.equal(restored.board.groups[0].summary, base.board.groups[0].summary);
    const current = await readBoard(app);
    assert.equal(current.revision, restored.revision);
    assert.equal(current.board.groups[0].summary, base.board.groups[0].summary);
    assert.equal(share.equal(current.board, base.board), true);
  });
});

test('share-core merge: dependency removals stay removed while unrelated fields merge', () => {
  const base = {
    groups: [{ id: 'g', summary: 's', tasks: [{ id: 't', nodes: [{ id: 'a', deps: [] }, { id: 'b', deps: ['a', 'c'] }] }] }],
    archivedGroups: []
  };
  const local = clone(base);
  local.groups[0].tasks[0].nodes[1].deps = ['c'];
  const remote = clone(base);
  remote.groups[0].summary = 'remote';
  remote.groups[0].tasks[0].nodes[1].name = 'remote node name';
  const merged = share.threeWayMerge(base, local, remote);
  assert.deepEqual(merged.conflicts, []);
  assert.deepEqual(merged.board.groups[0].tasks[0].nodes[1].deps, ['c']);
  assert.equal(merged.board.groups[0].summary, 'remote');
  assert.equal(merged.board.groups[0].tasks[0].nodes[1].name, 'remote node name');
});

test('shared server: archive and stale edits merge into one archived item, not duplicate ids', async () => {
  await withServer(async (app) => {
    const base = await readBoard(app);
    const archived = clone(base.board);
    const group = archived.groups[0];
    const task = group.tasks.shift();
    task.archivedAt = '2030-01-01 10:00';
    group.archivedTasks.push(task);
    const first = await save(app, base.revision, archived);
    assert.equal(first.status, 200);
    const staleEdit = clone(base.board);
    staleEdit.groups[0].tasks[0].nodes[0].name = '归档前最后一次改名';
    const second = await save(app, base.revision, staleEdit);
    assert.equal(second.status, 200, JSON.stringify(second.data));
    assert.equal(second.data.merged, true);
    const mergedGroup = second.data.board.groups[0];
    assert.equal(mergedGroup.tasks.some((item) => item.id === 'onboarding'), false);
    const archivedTask = mergedGroup.archivedTasks.find((item) => item.id === 'onboarding');
    assert.ok(archivedTask);
    assert.equal(archivedTask.nodes[0].name, '归档前最后一次改名');
    assert.equal(second.data.board.groups.length + second.data.board.archivedGroups.length, 3);
  });

  await withServer(async (app) => {
    const base = await readBoard(app);
    const archived = clone(base.board);
    const group = archived.groups.shift();
    group.archivedAt = '2030-01-01 10:00';
    archived.archivedGroups.push(group);
    const first = await save(app, base.revision, archived);
    assert.equal(first.status, 200);
    const staleEdit = clone(base.board);
    staleEdit.groups[0].summary = '归档前写的新摘要';
    const second = await save(app, base.revision, staleEdit);
    assert.equal(second.status, 200, JSON.stringify(second.data));
    assert.equal(second.data.merged, true);
    assert.equal(second.data.board.groups.length, 2);
    assert.equal(second.data.board.archivedGroups.length, 1);
    assert.equal(second.data.board.archivedGroups[0].id, 'growth');
    assert.equal(second.data.board.archivedGroups[0].summary, '归档前写的新摘要');
    assert.equal(second.data.board.groups.some((item) => item.id === 'growth'), false);
  });
});
