#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BoardStore } from './store.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(process.env.STARMAP_DATA_DIR || path.join(dir, 'data'));
const args = process.argv.slice(2);
const store = new BoardStore({ dataDir, seedPath: path.join(dir, 'seed-board.json') });
try {
  if (args.includes('--list') || args.length === 0) {
    const current = store.getCurrent();
    console.log(`当前版本：r${current.revision} · ${current.updatedAt}`);
    console.log('可用历史版本（新版在前）：');
    for (const item of store.listRevisions(30)) {
      console.log(`  r${item.revision}  ${item.createdAt}  ${item.bytes} bytes${item.conflicts.length ? `  conflicts:${item.conflicts.length}` : ''}`);
    }
    console.log('');
    console.log('恢复某个版本：node server/restore.mjs --to <revision>');
  } else if (args[0] === '--to' && args[1]) {
    const target = Number(args[1].replace(/^r/i, ''));
    if (!Number.isInteger(target) || target < 1) throw new Error('revision must be a positive integer');
    const current = store.getCurrent();
    if (current.revision === target) {
      console.log(`r${target} 已经是当前版本。`);
    } else {
      const restored = store.restoreRevision(target);
      console.log(`已恢复 r${target} 的内容，并保存为新的 r${restored.revision}。旧历史仍保留。`);
    }
  } else {
    console.error('用法：node server/restore.mjs --list | --to <revision>');
    process.exitCode = 2;
  }
} catch (error) {
  console.error('恢复失败：', error.message);
  process.exitCode = 1;
} finally {
  store.close();
}
