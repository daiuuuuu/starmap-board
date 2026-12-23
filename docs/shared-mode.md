# 共享看板：GitHub Pages 前端 + 本机后端

这套模式让**拿到链接的人从外网打开 GitHub Pages 就能查看同一块看板**，数据不放在云端数据库：所有读写都经过 HTTPS 隧道，存进这台电脑上的 SQLite。链接分两种：**可编辑链接**（查看 + 编辑）和**只读查看链接**（只能查看）。

上班时电脑开机并运行服务即可使用；下班关闭电脑后，页面会显示“共享看板暂时离线”，不显示旧数据，也不能编辑。这是约定好的行为，不做下班后的只读快照。

## 它是怎么工作的

```text
任何地方的浏览器
  │ https://<你的 GitHub Pages 地址>/#key=<可编辑或只读密钥>
  ▼
GitHub Pages：index.html / styles.css / app.js / share-core.js / config.js / assets
  │ HTTPS 请求（X-Board-Key 请求头，CORS 到 GitHub Pages 来源）
  ▼
Cloudflare Tunnel 或 Tailscale Funnel（固定 HTTPS 地址）
  │
  ▼
你这台电脑：Node.js 服务（默认 127.0.0.1:8787）+ server/data/board.sqlite
```

- 前端从 `config.js` 读取公用的 `apiBase`；**访问密钥只放在分享链接的 `#key=…` 后面**，不会经过 GitHub Pages 的服务器。密钥对应的角色由后端判定：编辑密钥可 GET/PUT，只读密钥只可 GET，PUT 与历史接口返回 403 `read_only`。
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
   - `server/data/board.sqlite`：看板数据库，包含当前工作清单（A–G 42 项）以及之后的所有保存版本；
   - `server/data/access-key.txt`：**可编辑链接**的访问密钥；
   - `server/data/view-key.txt`：**只读查看链接**的访问密钥（两把密钥自动生成且不同）。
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
| `STARMAP_KEY` | 自动生成到 `access-key.txt` | 显式指定可编辑链接的访问密钥；不设置时用文件里的密钥 |
| `STARMAP_VIEW_KEY` | 自动生成到 `view-key.txt` | 显式指定只读查看链接的访问密钥；必须与编辑密钥不同 |
| `STARMAP_ALLOWED_ORIGINS` | `*` | 允许的前端来源，多个用逗号分隔；建议上线后改成 `https://<账号>.github.io`（自定义域名也要加上） |

### 上班开机、下班关机的日常

- 上班：打开电脑 → 确认终端窗口里的服务还在 → 确认隧道在线（Tailscale Funnel 或 cloudflared）。
- 下班：直接关闭电脑/窗口即可。**数据已经写进 `server/data/board.sqlite`**；重新开机后再启动服务，数据还在。
- 电脑休眠时服务也连不上。建议 Windows 电源设置里把“接通电源时，在此时间后使设备进入睡眠状态”设为“从不”，或者只在下班后手动关机。
- 想让工作电脑登录 Windows 后自动启动服务：可以用任务计划程序建立“登录时”任务，程序 `node`，参数 `server\server.mjs`，起始于项目目录；更简单的是把 `server/start-board.cmd` 的快捷方式放进 `shell:startup`。

## 一键工作日脚本（已配置，最省事）

在项目根目录双击 `start-shared-workday.cmd`，或在 PowerShell 运行：

```powershell
node server/workday.mjs
```

它会：

1. 启动 `server/server.mjs`（默认 `127.0.0.1:8787`，数据在 `server/data/board.sqlite`）。
2. 用 **Cloudflare Quick Tunnel** 打开一个 HTTPS 隧道（无需 Cloudflare 账号）。`server/workday.mjs` 会在第一次运行时把 `cloudflared.exe` 下载到 `server/data/`（不入 Git）。
3. 等公网 `/api/health` 可达后，把本次随机得到的 `https://….trycloudflare.com` 写进 `config.js` 的 `apiBase`，用 `git` 提交并推送到 `origin/main`。
4. 轮询 GitHub Pages，直到线上 `config.js` 已指向新地址，然后打印并保存当天的两条链接：可编辑到 `server/data/edit-link.txt`、只读到 `server/data/view-link.txt`（旧 `share-link.txt` 保留为可编辑链接）。

注意：

- Quick Tunnel 的地址**每次重启都可能变化**；这是不用注册账号的代价。脚本自动更新 `config.js` 并推送，但 GitHub Pages 部署需要几十秒到几分钟；之后等它打印“已上线”再发链接。浏览器如果刚打开过旧配置，刷新一次即可。
- **重复启动自动接管**：如果双击启动时 `127.0.0.1:8787` 已有旧的本机看板服务（例如之前的启动窗口还开着，或旧实例留在后台），脚本会检测到 `starmap-board` 的 `/api/health`，先用 PowerShell 确认占用 8787 的进程是本项目的 `node server.mjs`，停掉旧服务并等端口释放，再启动新的服务和隧道。启动日志会出现“检测到旧的本机看板服务仍在 8787 端口运行，正在先停掉旧实例并重新启动…”。这样不会出现 `listen EADDRINUSE: address already in use 127.0.0.1:8787`；若端口被其他程序占用，仍会失败并提示确认。
- **自动自愈**：Quick Tunnel 是临时隧道，Cloudflare 可能在约一天后回收（日志出现 `Tunnel not found`），或 cloudflared 进程退出。workday 脚本每 15 秒检查公网 `/api/health`：日志出现 `Tunnel not found`（或进程退出）会立即重建；连续两次健康检查失败（约 30 秒）也会重建。重建后脚本重新写 `config.js`、`git push` 并等 GitHub Pages 生效；分享链接的 `#key=` 两把密钥不变，但已打开的标签页需要刷新才会读新的 `apiBase`。期间会短暂离线 1–3 分钟。
- **只认公告块里的隧道地址**：cloudflared 在请求 quick Tunnel 失败时，错误信息里会出现 `https://api.trycloudflare.com/tunnel`。脚本现在只在 `Your quick Tunnel has been created!` 区块里取 URL，并排除 `api.`；cloudflared 未拿到地址就退出时立即重试，重建失败按指数退避（5 秒→60 秒封顶），避免在 `api.trycloudflare.com` 上反复 HTTP 405 或向 config.js 写入非隧道地址。
- **自动发现新隧道地址**：页面因隧道地址变化进入离线状态后，每次重试前会先以缓存破坏方式重读公开 `config.js`（4 秒超时，失败后 10 秒节流；点“重新连接”则立即重读）。读到新 `apiBase` 后立即切换并重新读取看板，待保存修改留在队列里继续提交。这样旧标签页不会永久停在过期隧道上；打开旧版页面的标签仍需手动刷新一次获取前端更新。

- 如果 `Tunnel not found` 后脚本的输出显示“自动重建隧道第 N 次失败”，通常是本机到 GitHub/Cloudflare 的网络暂时断了；脚本会在网络恢复后继续重试，不需要重新发链接。
- 自动推送依赖这台电脑上 `gh auth login` 的 Git 凭据（当前已登录 `daiuuuuu`）以及仓库 `origin` 的写权限。换电脑、把项目拷走后，需要先 `gh auth login` 或手动配置 Git 凭据。
- Quick Tunnel 适合我们这种“上班时开着、下班关掉”的个人共享；如果某天 `trycloudflare.com` 网络不稳定，可升级为下面带账号的 Tailscale Funnel 或带自有域名的 Cloudflare 命名隧道。
- 这个脚本只负责“上班启动”。下班直接关窗口/关机。下一次上班再双击，它会用新地址重新部署并打印新链接（分享链接的 `#key=` 不变）。
- 如需开机后自动启动，可把 `start-shared-workday.cmd` 的快捷方式放进 `shell:startup`（会弹出运行窗口，可最小化）。服务运行期间不要合盖休眠。

## 手动 HTTPS 隧道（可选，二选一）

> 上面的 Quick Tunnel 已经是自动方案。下面的两种更稳定，但需要账号/域名，一次性配置后地址固定：
>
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

前端配好后，有两条完整链接（同一块看板）：

```text
可编辑：https://<账号>.github.io/<仓库>/#key=<server/data/access-key.txt / edit-link.txt 里的密钥>
只读查看：https://<账号>.github.io/<仓库>/#key=<server/data/view-key.txt / view-link.txt 里的密钥>
```

访问密钥只放在 `#` 后面的片段里，浏览器不会把它发给 GitHub Pages；页面脚本会用它作为 `X-Board-Key` 请求头发给本机后端。

- **可编辑链接**：任何同时拥有它且电脑在线的人都能查看和编辑；它是完整权限，不要当成只读链接发到公开群/公开网页。
- **只读查看链接**：打开后看到同一块看板并实时同步编辑链接的修改，但不能修改。界面会隐藏“新建任务 / 添加分组 / 新建节点”、任务和分组的“⋯”菜单、归档/恢复/永久删除、删除节点；标题、备注、工作链接、分组说明、负责人、计划日期变为只读，状态按钮禁用，节点不能拖动，页脚显示“只读查看 · 已同步 · 时:分”。即使绕过界面直接用只读密钥发 PUT 或读历史，服务端也会返回 403 `read_only`。只读页面仍可选择节点、切换任务/视图和导出 PDF。

- 链接失效/要换密钥时：停止服务，删除 `server/data/view-key.txt` 可单独换只读链接；删除 `server/data/access-key.txt`（或在启动前设置新的 `STARMAP_KEY`）会换可编辑密钥；重新启动后把新密钥放进对应链接。旧链接随即失效；数据不变。若只还原可编辑密钥而不还原 `view-key.txt`，需要同步更新只读链接。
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
- 不要提交 `server/data/`。如果误删这个目录，下一次启动会用 `server/seed-board.json` 重新建一个包含当前 A–G 42 项任务的看板；密钥也会重新生成。旧演示看板只保留在 `server/tests/fixture-board.json` 供 Node/共享 E2E 测试使用（通过 `seedPath` / `STARMAP_SEED_PATH`），不会回到线上看板。
- 已知边界：单机 SQLite，无账号体系；访问控制是“链接里的密钥”，只有编辑/只读两级，不能逐人撤销或识别是谁编辑。可编辑链接的持有人都可以编辑，只读链接只可查看；下线即不可读、不可改。没有下班快照，也没有云备份，电脑硬盘损坏只能靠你自己做的备份恢复。
- 保存大小：HTTP 请求体上限 2,000,000 字节；看板 JSON 序列化后上限 1,500,000 字节。超限时服务端返回 413 `board_too_large`，页面会显示“看板内容超过了大小上限”的专门提示，不会进入无限自动重试；点“重新连接”会放弃未保存的超大修改并载入服务器上的最新版本。

## 验证

```powershell
node --test server/tests/server.test.mjs      # 9 项 API / 合并 / 校验 / 历史测试
python tools\shared_smoke_test.py             # 20 项多浏览器共享端到端测试
python tools\smoke_test.py                    # 149 项静态演示模式回归
```

共享端到端测试会自动启动临时后端和多个浏览器上下文：验证外网形态的跨域连接、A 改 B 不用刷新即可见、新浏览器读取服务器持久化数据、正在输入时不被远端更新覆盖、同字段冲突提示、保存失败/服务停机时的离线锁与重试、自动重连、离线门会关闭节点/任务/分组三个原生弹窗、413 超大提示与手动重连恢复；只读查看链接的只读界面、实时看到可编辑链接的修改、用只读密钥 PUT 返回 403 `read_only`；以及错误密钥和缺失密钥提示。
