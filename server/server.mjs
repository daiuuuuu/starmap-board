#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startBoardServer } from './app.mjs';

const serverDir = path.dirname(fileURLToPath(import.meta.url));

try {
  const app = await startBoardServer({
    dataDir: process.env.STARMAP_DATA_DIR || path.join(serverDir, 'data'),
    log: (message) => console.log(`[starmap] ${message}`)
  });
  console.log('');
  console.log('星图共享看板 · 本机服务已启动');
  console.log(`本机可编辑打开：${app.localUrl}`);
  console.log(`本机只读查看打开：${app.localViewUrl}`);
  console.log(`监听地址：${app.host}:${app.port}`);
  console.log(`数据文件：${path.join(app.dataDir, 'board.sqlite')}`);
  console.log('');
  console.log('下一步：');
  console.log('  1. 上班时保持这台电脑开机并运行本窗口。');
  console.log('  2. 按 docs/shared-mode.md 配置 HTTPS 隧道，把地址填进 GitHub 仓库的 config.js。');
  console.log('  3. 同事使用 GitHub Pages 的共享链接（#key=…）打开看板。');
  console.log('  4. 下班直接关闭本窗口 / 关机即可；数据已在本机 SQLite 中保存。');
  console.log('');

  let closing = false;
  const shutdown = async () => {
    if (closing) return;
    closing = true;
    try { await app.close(); } catch (error) { console.error(error); }
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
} catch (error) {
  console.error('启动共享看板失败：', error && error.stack ? error.stack : error);
  process.exitCode = 1;
}
