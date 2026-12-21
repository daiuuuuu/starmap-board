# 共享看板：GitHub Pages 前端 + 本机后端

这套模式让**任何人从外网打开 GitHub Pages 链接就能查看并编辑同一块看板**，但数据不放在云端数据库：所有读写都经过 HTTPS 隧道，存进这台电脑上的 SQLite。

上班时电脑开机并运行服务即可使用；下班关闭电脑后，页面会显示“共享看板暂时离线”，不显示旧数据，也不能编辑。这是约定好的行为，不做下班后的只读快照。

## 它是怎么工作的

```text
任何地方的浏览器
  │ https://<你的 GitHub Pages 地址>/#key=<访问密钥>
  ▼
GitHub Pages：index.html / styles.css / app.js / share-core.js / config.js / assets
  │ HTTPS 请求（X-Board-Key 请求头，CORS 到 GitHub Pages 来源）
  ▼
Cloudflare Tunnel 或 Tailscale Funnel（固定 HTTPS 地址）
  │
  ▼
你这台电脑：Node.js 服务（默认 127.0.0.1:8787）+ server/data/board.sqlite
```

- 前端从 `config.js` 读取公用的 `apiBase`；**访问密钥只放在分享链接的 `#key=…` 后面**，不会经过 GitHub Pages 的服务器。
- 没有访问密钥或密钥错误时，页面只显示对应的提示，不下载看板数据。
- 服务端是单进程 Node 22.13+（内置 `node:sqlite` 无需实验开关），不需要安装 npm 依赖。
- 每个浏览器只记住自己看到哪个分组/任务/视图（`localStorage` 的 `starmap-ui-v6`），看板内容以本机数据库为准。
- 页面每 1.5 秒检查一次版本；保存仍即时发送。两个编辑器改不同字段会自动合并；同时改同一字段时最后保存的版本生效，并给双方明确提示，不会悄悄覆盖。
- 保存失败、服务断开时，正在编辑的页面会被离线提示层锁住；未保存的修改留在内存里，服务恢复后自动重试（不会假装已保存）。

## 一次性准备

1. **Node.js**：安装 Node 22.13 或更新版本（本机当前用 Node 24；22.5–22.12 的内置 SQLite 还需要实验开关，因此不把 22.5 当最低版本）。运行 `node -v` 能看到版本即可。
2. **把前端放进 GitHub 仓库并开启 Pages**
   - 仓库至少需要这些运行文件：`index.html`、`styles.css`、`app.js`、`share-core.js`、`config.js`、`assets/`。
   - 可以把整个项目放到仓库根目录，Pages 的 Source 选 `Deploy from a branch` → `main` → `/ (root)`。
   - `server/data/` 已在 `.gitignore` 里（数据库和访问密钥），**不要提交它**。
3. **在电脑上启动服务**（见下一节）。第一次启动会生成：
   - `server/data/board.sqlite`：看板数据库，包含初始演示内容以及之后的所有保存版本；
   - `server/data/access-key.txt`：本次共享的访问密钥。
4. **配置 HTTPS 隧道**（Tailscale Funnel 或 Cloudflare Tunnel，二选一，见下文），拿到一个固定的 `https://…` 地址。
5. **把地址填进 GitHub 仓库的 `config.js`**：
   ```js
   window.STARMAP_CONFIG = {
     apiBase: "https://你的隧道地址"
   };
   ```
   commit/push 后 GitHub Pages 会更新页面。不要把访问密钥写进这个文件。
6. 打开分享链接（见“分享链接”），先在电脑上测一次，再用手机流量从外网测一次。

## 启动本机服务

在项目目录打开 PowerShell 或 CMD：

```powershell
node server/server.mjs
```

也可以双击 `server/start-board.cmd`。启动后终端会打印本机地址，例如：

```text
本机打开：http://127.0.0.1:8787/#key=<自动生成的访问密钥>
```

默认只监听 `127.0.0.1:8787`，不需要（也不应该）在路由器上开放端口。

可选环境变量：

| 变量 | 默认值 | 用途 |
|---|---|---|
| `STARMAP_PORT` | `8787` | 本机服务端口；Tailscale/Cloudflare 的入口目标要一致 |
| `STARMAP_DATA_DIR` | `server/data` | SQLite 和密钥文件所在目录；备份时复制这个目录 |
| `STARMAP_KEY` | 自动生成到 `access-key.txt` | 显式指定访问密钥；不设置时用文件里的密钥 |
| `STARMAP_ALLOWED_ORIGINS` | `*` | 允许的前端来源，多个用逗号分隔；建议上线后改成 `https://<账号>.github.io`（自定义域名也要加上） |

### 上班开机、下班关机的日常

- 上班：打开电脑 → 确认终端窗口里的服务还在 → 确认隧道在线（Tailscale Funnel 或 cloudflared）。
- 下班：直接关闭电脑/窗口即可。**数据已经写进 `server/data/board.sqlite`**；重新开机后再启动服务，数据还在。
- 电脑休眠时服务也连不上。建议 Windows 电源设置里把“接通电源时，在此时间后使设备进入睡眠状态”设为“从不”，或者只在下班后手动关机。
- 想让工作电脑登录 Windows 后自动启动服务：可以用任务计划程序建立“登录时”任务，程序 `node`，参数 `server\server.mjs`，起始于项目目录；更简单的是把 `server/start-board.cmd` 的快捷方式放进 `shell:startup`。

## HTTPS 隧道（二选一）

> GitHub Pages 是 HTTPS 页面；浏览器会拦截它去请求 `http://` 地址。因此必须有 **HTTPS 的隧道地址**，不能直接把 `http://192.168.x.x:8787` 填进 `config.js`。隧道是从电脑主动连出去的，无需公网 IP，也无需开放路由器端口。

### 方案 A：Tailscale Funnel（不用买域名）

1. 在这台电脑和手机上安装 Tailscale 并登录同一账号。
2. 首次启用 Funnel：访问 Tailscale 管理后台的 Access Controls / DNS 页面，按提示开启 HTTPS Certificates 与 Funnel 权限。
3. 在电脑上运行：
   ```powershell
   tailscale funnel --bg 8787
   ```
4. 运行 `tailscale funnel status` 或看命令输出，会得到形如 `https://<机器名>.<tailnet>.ts.net/` 的固定 HTTPS 地址。
5. 把这个地址填进 `config.js` 的 `apiBase`。`--bg` 会在 Tailscale 服务重启后保持 Funnel 设置。

也可以双击 `server/start-tailscale-funnel.cmd` 做同样的事。

### 方案 B：Cloudflare Tunnel（有接入 Cloudflare 的域名时）

1. 在这台电脑安装 `cloudflared`，依次执行：
   ```powershell
   cloudflared tunnel login
   cloudflared tunnel create starmap
   cloudflared tunnel route dns starmap board-api.example.com
   ```
   把 `board-api.example.com` 换成你自己的子域名。
2. 在 `%USERPROFILE%\.cloudflared\config.yml` 配置：
   ```yaml
   tunnel: starmap
   credentials-file: C:\Users\<你的用户名>\.cloudflared\<tunnel-id>.json
   ingress:
     - hostname: board-api.example.com
       service: http://127.0.0.1:8787
     - service: http_status:404
   ```
3. 运行 `cloudflared tunnel run starmap`，把这个子域名的 `https://` 地址填进 `config.js` 的 `apiBase`。
4. 如需开机自动启动，可把 `cloudflared tunnel run starmap` 做成登录时运行的计划任务（或安装 cloudflared 的 Windows 服务）。

## 分享链接

前端配好后，同事打开的完整链接是：

```text
https://<账号>.github.io/<仓库>/#key=<server/data/access-key.txt 里的密钥>
```

访问密钥只放在 `#` 后面的片段里，浏览器不会把它发给 GitHub Pages；页面脚本会用它作为 `X-Board-Key` 请求头发给本机后端。**任何同时拥有这个完整链接且电脑在线的人都能查看和编辑**，所以不要把它当只读链接发到公开群/公开网页。

- 链接失效/要换密钥时：停止服务，删除 `server/data/access-key.txt`（或在启动前设置新的 `STARMAP_KEY`），重新启动，把新密钥放进分享链接。旧链接随即失效；数据不变。
- 不建议把密钥写进 `config.js` 或提交到仓库；链接里的 `#key=` 可以正常复制/粘贴。

## 数据、备份和恢复

- 所有分组、任务、节点、状态、备注、工作链接、拖动位置、归档内容和每次保存的历史版本都在 `server/data/board.sqlite`。
- **备份**：最简单是停止服务后，把整个 `server/data/` 文件夹复制到网盘或移动硬盘；恢复时把文件夹放回原位置再启动。
- 每次保存都会写入一个新版本（保留最近 2000 个版本）。查看和回滚：
  ```powershell
  node server/restore.mjs --list
  node server/restore.mjs --to 12
  ```
  `--to` 会把第 12 个版本的内容保存成一个新的最新版本（历史不会被删除），所有打开的页面下一次轮询会读到恢复后的内容。
- 不要提交 `server/data/`。如果误删这个目录，下一次启动会用 `server/seed-board.json` 重新建一个只有初始演示数据的看板；密钥也会重新生成。
- 已知边界：单机 SQLite，无账号体系；访问控制是“分享链接里的密钥”。所有访问者在电脑在线时都可以编辑；下线即不可读、不可改。没有下班快照，也没有云备份，电脑硬盘损坏只能靠你自己做的备份恢复。
- 保存大小：HTTP 请求体上限 2,000,000 字节；看板 JSON 序列化后上限 1,500,000 字节。超限时服务端返回 413 `board_too_large`，页面会显示“看板内容超过了大小上限”的专门提示，不会进入无限自动重试；点“重新连接”会放弃未保存的超大修改并载入服务器上的最新版本。

## 验证

```powershell
node --test server/tests/server.test.mjs      # 9 项 API / 合并 / 校验 / 历史测试
python tools\shared_smoke_test.py             # 18 项双浏览器共享端到端测试
python tools\smoke_test.py                    # 149 项静态演示模式回归
```

共享端到端测试会自动启动临时后端和两个浏览器上下文：验证外网形态的跨域连接、A 改 B 不用刷新即可见、新浏览器读取服务器持久化数据、正在输入时不被远端更新覆盖、同字段冲突提示、保存失败/服务停机时的离线锁与重试、自动重连、离线门会关闭节点/任务/分组三个原生弹窗、413 超大提示与手动重连恢复、错误密钥和缺失密钥提示。
