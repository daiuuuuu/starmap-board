#!/usr/bin/env node
/* One-command workday launcher:
 * local board server + no-account Cloudflare quick tunnel + auto-publish the
 * HTTPS tunnel address into config.js, then wait for GitHub Pages to serve it.
 * The tunnel URL is random each time cloudflared starts, so config.js is
 * committed to the repository whenever it changes. A watchdog recreates an
 * expired quick tunnel (Cloudflare may retire these after roughly a day) and
 * republishes config.js without touching the users' #key share links.
 */
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SERVER_DIR, '..');
const DATA_DIR = path.resolve(process.env.STARMAP_DATA_DIR || path.join(SERVER_DIR, 'data'));
const PORT = Number(process.env.STARMAP_PORT || 8787);
const PAGES_URL = (process.env.STARMAP_PAGES_URL || 'https://daiuuuuu.github.io/starmap-board/').replace(/\/+$/, '/');
const CLOUDFLARED = path.join(DATA_DIR, process.platform === 'win32' ? 'cloudflared.exe' : 'cloudflared');
const CLOUDFLARED_DOWNLOAD = 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe';
const log = (message) => console.log(`[星图共享] ${message}`);

let serverProc = null;
let tunnelProc = null;
let tunnelUrl = null;
let shuttingDown = false;
let tunnelUrlPromise = null;
let resolveTunnelUrl = null;
let rotatingTunnel = false;
let watchdogTimer = null;
let watchdogBusy = false;
let watchdogFailures = 0;

async function fetchWithTimeout(url, timeoutMs = 9000, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal, cache: 'no-store' });
  } finally {
    clearTimeout(timer);
  }
}

function git(args) {
  return execFileSync('git', args, {
    cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']
  }).trim();
}

async function ensureCloudflared() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(CLOUDFLARED)) return;
  if (process.platform !== 'win32') throw new Error('自动下载（目前只支持 Windows x64）。请手动安装 cloudflared 到 server/data/cloudflared。');
  log('第一次运行：正在下载 cloudflared（约 55 MB，仅保存到 server/data/，不会提交到仓库）…');
  const response = await fetchWithTimeout(CLOUDFLARED_DOWNLOAD, 180000);
  if (!response.ok) throw new Error(`cloudflared 下载失败：HTTP ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  const temporary = `${CLOUDFLARED}.download`;
  fs.writeFileSync(temporary, buffer);
  fs.renameSync(temporary, CLOUDFLARED);
  log('cloudflared 下载完成。');
}

function startServer() {
  serverProc = spawn(process.execPath, [path.join(SERVER_DIR, 'server.mjs')], {
    cwd: ROOT, env: { ...process.env, STARMAP_PORT: String(PORT) },
    stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true
  });
  serverProc.stderr.on('data', (chunk) => process.stderr.write(`[board] ${chunk}`));
  serverProc.on('exit', (code) => {
    if (!shuttingDown) {
      log(`本机服务意外退出（${code}）。请确认端口 ${PORT} 没有被其他程序占用。`);
      void shutdown(1);
    }
  });
}

async function waitLocalHealth() {
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    if (serverProc && serverProc.exitCode !== null) throw new Error('本机服务没有启动成功');
    let healthy = false;
    try {
      const response = await fetchWithTimeout(`http://127.0.0.1:${PORT}/api/health`, 1500);
      if (response.ok) {
        const data = await response.json().catch(() => null);
        if (data && data.ok && data.service === 'starmap-board') healthy = true;
      }
    } catch (error) { /* keep waiting */ }
    if (healthy) {
      // Give a just-spawned server a moment to settle; this avoids treating an
      // older instance on the same port as proof that our new child is healthy.
      await sleep(200);
      if (serverProc && serverProc.exitCode !== null) throw new Error('本机服务没有启动成功（端口可能被占用）');
      return;
    }
    await sleep(400);
  }
  throw new Error('本机服务健康检查超时');
}

async function localBoardHealth(timeoutMs = 1500) {
  try {
    const response = await fetchWithTimeout(`http://127.0.0.1:${PORT}/api/health`, timeoutMs, { headers: { Accept: 'application/json' } });
    if (!response.ok) return null;
    const data = await response.json();
    return data && data.ok && data.service === 'starmap-board' ? data : null;
  } catch (error) {
    return null;
  }
}

async function stopOldBoardIfRunning() {
  if (!(await localBoardHealth())) return false;
  log(`检测到旧的本机看板服务仍在 ${PORT} 端口运行，正在先停掉旧实例并重新启动…`);
  if (process.platform !== 'win32') {
    throw new Error(`端口 ${PORT} 被旧的本机看板服务占用；请先结束旧进程再启动。`);
  }
  const script = String.raw`
    $ErrorActionPreference = 'Stop'
    $conn = Get-NetTCPConnection -LocalPort ${PORT} -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $conn) { Write-Output 'NO_LISTENER'; exit 0 }
    $ownerId = [int]$conn.OwningProcess
    $proc = Get-CimInstance Win32_Process -Filter "ProcessId=$ownerId"
    if (-not $proc) { Write-Output 'NO_PROCESS'; exit 1 }
    if ($proc.Name -ne 'node.exe' -or $proc.CommandLine -notmatch 'server[\\/]+server\.mjs') {
      Write-Output ('NOT_STARMAP ' + $proc.Name)
      exit 1
    }
    Stop-Process -Id $ownerId -Force
    Write-Output ('STOPPED ' + $ownerId)
  `;
  let output = '';
  try {
    output = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
      encoding: 'utf8', windowsHide: true
    }).trim();
  } catch (error) {
    const detail = String(error.stderr || error.stdout || error.message || '').trim();
    throw new Error(`自动停止旧实例失败：${detail || '未知错误'}`);
  }
  if (!/^STOPPED \d+$/m.test(output)) {
    throw new Error(`自动停止旧实例失败（${output || '没有输出'}）。请确认端口 ${PORT} 被哪个程序占用。`);
  }
  const deadline = Date.now() + 12000;
  while (Date.now() < deadline) {
    if (!(await localBoardHealth(800))) {
      await sleep(500);
      log('旧实例已停止，继续启动新的共享看板。');
      return true;
    }
    await sleep(250);
  }
  throw new Error(`旧实例未在预期时间内释放端口 ${PORT}。`);
}

function cleanLine(line) {
  return line.replace(/\x1b\[[0-9;]*m/g, '').replace(/\s+$/, '');
}

function startTunnel() {
  tunnelUrl = null;
  tunnelUrlPromise = new Promise((resolve) => { resolveTunnelUrl = resolve; });
  const logPath = path.join(DATA_DIR, 'tunnel.log');
  fs.appendFileSync(logPath, `\n--- ${new Date().toISOString()} ---\n`);
  const proc = spawn(CLOUDFLARED, ['tunnel', '--url', `http://127.0.0.1:${PORT}`, '--no-autoupdate'], {
    cwd: ROOT, env: process.env, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true
  });
  tunnelProc = proc;
  let firstUrlPrinted = false;
  let quickTunnelAnnounced = false;
  const consume = (chunk) => {
    const line = cleanLine(chunk.toString('utf8'));
    if (!line) return;
    fs.appendFileSync(logPath, line + '\n');
    if (tunnelProc !== proc) return;
    // Only the URL in cloudflared's "Your quick Tunnel has been created" block is
    // the public tunnel. API error messages can contain api.trycloudflare.com too,
    // which is not a tunnel and must never be published to config.js.
    if (/Your quick Tunnel has been created!/i.test(line)) quickTunnelAnnounced = true;
    if (!tunnelUrl && quickTunnelAnnounced) {
      const match = line.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
      if (match && !/^https:\/\/api\./i.test(match[0])) {
        tunnelUrl = match[0];
        resolveTunnelUrl(tunnelUrl);
      }
    }
    if (/trycloudflare\.com|Registered tunnel connection|\b(?:ERR|WRN)\b|failed|error/i.test(line) && !firstUrlPrinted) {
      console.log(`[tunnel] ${line}`);
      if (/trycloudflare\.com/.test(line)) firstUrlPrinted = true;
    }
    if (/Tunnel not found/i.test(line) && !rotatingTunnel) {
      void rotateTunnel('cloudflared 报告 Tunnel not found');
    }
  };
  readline.createInterface({ input: proc.stdout }).on('line', consume);
  readline.createInterface({ input: proc.stderr }).on('line', consume);
  proc.on('exit', (code) => {
    if (shuttingDown || tunnelProc !== proc) return;
    if (!tunnelUrl) {
      if (resolveTunnelUrl) resolveTunnelUrl(null);
      return;
    }
    log(`隧道进程已退出（${code}），正在自动重建…`);
    void rotateTunnel('cloudflared 进程退出');
  });
}

async function waitForTunnelUrl(timeoutMs = 70000) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('等待 cloudflared 分配 HTTPS 地址超时')), timeoutMs);
  });
  try {
    const url = await Promise.race([tunnelUrlPromise, timeout]);
    if (!url) throw new Error('cloudflared 在分配隧道地址前退出');
    return url;
  } finally { clearTimeout(timer); }
}

async function waitForPublicHealth(url, timeoutMs = 120000) {
  const deadline = Date.now() + timeoutMs;
  let last = '还没有响应';
  let attempt = 0;
  while (Date.now() < deadline) {
    attempt += 1;
    try {
      const response = await fetchWithTimeout(`${url}/api/health`, 9000, { headers: { Accept: 'application/json' } });
      if (response.ok) {
        const data = await response.json();
        if (data && data.ok && data.service === 'starmap-board') return;
      }
      last = `HTTP ${response.status}`;
    } catch (error) { last = error.message; }
    if (attempt === 1 || attempt % 5 === 0) log(`等待公网 DNS/隧道就绪…（${last}）`);
    await sleep(2000);
  }
  throw new Error(`公网 HTTPS 健康检查没有通过（${last}）。这一般是网络阻止了 trycloudflare 或电脑防火墙。`);
}

function writeConfig(url) {
  const configPath = path.join(ROOT, 'config.js');
  const before = fs.readFileSync(configPath, 'utf8');
  if (!/^\s*apiBase:\s*"[^"]*"/m.test(before)) throw new Error('config.js 里找不到 apiBase 字段');
  // Only replace the indented object property, never the example URL in the comment.
  const after = before.replace(/^(\s*apiBase:\s*)"[^"]*"/m, `$1"${url}"`);
  if (after === before) log('config.js 已经指向当前隧道地址');
  else {
    fs.writeFileSync(configPath, after, 'utf8');
    log(`已写入 config.js 的 apiBase = ${url}`);
  }
  return after !== before;
}

function publishConfig() {
  const status = git(['status', '--porcelain', '--', 'config.js']);
  if (!status) {
    log('config.js 没有变化，无需提交。');
    return false;
  }
  git(['add', '--', 'config.js']);
  git(['commit', '-m', 'Update shared tunnel URL', '--', 'config.js']);
  log('已提交新的隧道地址，正在推送到 GitHub…');
  try {
    git(['push', 'origin', 'HEAD:main']);
  } catch (error) {
    log('git push 失败。页面暂时还不会更新。');
    throw error;
  }
  return true;
}

async function waitForPages(url, timeoutMs = 240000) {
  const deadline = Date.now() + timeoutMs;
  let last = '等待部署';
  while (Date.now() < deadline) {
    try {
      const response = await fetchWithTimeout(`${PAGES_URL}config.js?ts=${Date.now()}`, 10000, {
        headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' }
      });
      const text = await response.text();
      const match = text.match(/^\s*apiBase:\s*"([^"]*)"/m);
      if (response.ok && match && match[1] === url) return;
      last = `HTTP ${response.status}（尚未发布新配置）`;
    } catch (error) { last = error.message; }
    await sleep(3000);
  }
  throw new Error(`GitHub Pages 还没显示新的隧道地址（${last}）。可在 GitHub 仓库的 Actions / Pages 页面查看部署状态。`);
}

async function publishUrl(url) {
  const changed = writeConfig(url);
  if (changed) {
    publishConfig();
    log('GitHub Pages 正在发布新隧道地址（一般需要几十秒到几分钟）…');
    await waitForPages(url);
    log('GitHub Pages 已显示新的后端地址。');
  } else {
    log('config.js 已指向当前隧道，无需推送。');
  }
}

async function rotateTunnel(reason) {
  if (shuttingDown || rotatingTunnel) return;
  rotatingTunnel = true;
  watchdogFailures = 0;
  log(`公网隧道不可用（${reason}），正在自动新建隧道并更新 GitHub Pages…`);
  const oldProc = tunnelProc;
  tunnelProc = null;
  if (oldProc && oldProc.exitCode === null) {
    try { oldProc.kill(); } catch (error) { /* ignore */ }
  }
  let attempt = 0;
  let retryDelay = 5000;
  while (!shuttingDown) {
    attempt += 1;
    try {
      startTunnel();
      const url = await waitForTunnelUrl();
      log(`新公网后端地址：${url}`);
      await waitForPublicHealth(url);
      await publishUrl(url);
      log('隧道已自动恢复，GitHub Pages 已更新；分享链接不变（刷新页面即可）。');
      rotatingTunnel = false;
      return;
    } catch (error) {
      log(`自动重建隧道第 ${attempt} 次失败：${error.message}`);
      const failedProc = tunnelProc;
      tunnelProc = null;
      if (failedProc && failedProc.exitCode === null) {
        try { failedProc.kill(); } catch (killError) { /* ignore */ }
      }
      await sleep(retryDelay);
      retryDelay = Math.min(Math.round(retryDelay * 1.6), 60000);
    }
  }
  rotatingTunnel = false;
}

function startWatchdog() {
  if (watchdogTimer) clearInterval(watchdogTimer);
  watchdogTimer = setInterval(async () => {
    if (shuttingDown || rotatingTunnel || watchdogBusy || !tunnelUrl) return;
    watchdogBusy = true;
    const checkingUrl = tunnelUrl;
    try {
      const response = await fetchWithTimeout(`${checkingUrl}/api/health`, 9000, { headers: { Accept: 'application/json' } });
      if (checkingUrl !== tunnelUrl) return;
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!data || !data.ok || data.service !== 'starmap-board') throw new Error('健康检查内容不对');
      watchdogFailures = 0;
    } catch (error) {
      if (checkingUrl !== tunnelUrl) return;
      watchdogFailures += 1;
      log(`公网隧道健康检查失败 ${watchdogFailures}/2：${error.message}`);
      if (watchdogFailures >= 2) {
        watchdogFailures = 0;
        void rotateTunnel('连续两次公网健康检查失败');
      }
    } finally {
      watchdogBusy = false;
    }
  }, 15000);
  if (typeof watchdogTimer.unref === 'function') watchdogTimer.unref();
}

async function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  if (watchdogTimer) clearInterval(watchdogTimer);
  log('正在停止本机服务和隧道…');
  try { if (tunnelProc && tunnelProc.exitCode === null) tunnelProc.kill(); } catch (error) { /* ignore */ }
  try { if (serverProc && serverProc.exitCode === null) serverProc.kill(); } catch (error) { /* ignore */ }
  setTimeout(() => process.exit(code), 800).unref();
  if (!serverProc && !tunnelProc) process.exitCode = code;
}

async function main() {
  await ensureCloudflared();
  await stopOldBoardIfRunning();
  log('启动本机共享看板服务…');
  startServer();
  await waitLocalHealth();
  let accessKey = process.env.STARMAP_KEY || '';
  if (!accessKey) {
    const keyPath = path.join(DATA_DIR, 'access-key.txt');
    if (fs.existsSync(keyPath)) accessKey = fs.readFileSync(keyPath, 'utf8').trim();
  }
  if (!accessKey) throw new Error('没有找到访问密钥 server/data/access-key.txt');
  let viewKey = process.env.STARMAP_VIEW_KEY || '';
  if (!viewKey) {
    const viewKeyPath = path.join(DATA_DIR, 'view-key.txt');
    if (fs.existsSync(viewKeyPath)) viewKey = fs.readFileSync(viewKeyPath, 'utf8').trim();
  }
  if (!viewKey) throw new Error('没有找到只读访问密钥 server/data/view-key.txt');

  log('启动 Cloudflare 临时 HTTPS 隧道…');
  startTunnel();
  const url = await waitForTunnelUrl();
  log(`公网后端地址：${url}`);
  await waitForPublicHealth(url);
  log('公网后端已经可达。');

  await publishUrl(url);
  const editLink = `${PAGES_URL}#key=${encodeURIComponent(accessKey)}`;
  const viewLink = `${PAGES_URL}#key=${encodeURIComponent(viewKey)}`;
  fs.writeFileSync(path.join(DATA_DIR, 'edit-link.txt'), editLink + '\n', 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'view-link.txt'), viewLink + '\n', 'utf8');
  // Older docs pointed at share-link.txt; keep it as the edit link for compatibility.
  fs.writeFileSync(path.join(DATA_DIR, 'share-link.txt'), editLink + '\n', 'utf8');
  console.log('');
  console.log('============================================================');
  console.log('  星图共享看板已上线（仅在这台电脑开机且本窗口运行时有效）');
  console.log('');
  console.log('  可编辑链接（任何拿到它的人都能查看并编辑）：');
  console.log('');
  console.log(`  ${editLink}`);
  console.log('');
  console.log('  只读查看链接（只能查看，不能修改）：');
  console.log('');
  console.log(`  ${viewLink}`);
  console.log('');
  console.log('  两条链接分别保存在 server/data/edit-link.txt 与 view-link.txt。');
  console.log('  下班：直接关闭本窗口或关机；页面会显示“共享看板暂时离线”。');
  console.log('  下次上班：双击 start-shared-workday.cmd，脚本会换新隧道并自动更新 Pages。');
  console.log('============================================================');
  startWatchdog();
}

process.on('SIGINT', () => { void shutdown(0); });
process.on('SIGTERM', () => { void shutdown(0); });
process.on('SIGHUP', () => { void shutdown(0); });

main().catch((error) => {
  log(`失败：${error && error.stack ? error.stack : error}`);
  void shutdown(1);
});
