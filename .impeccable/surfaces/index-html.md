---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# 星图 · 工作进展看板（静态展示页 v12 · 编辑/只读两种共享链接）

## 范围与模式

- **模式**：Operate（可操作的产品界面）。
- **主目标**：`index.html`。
- **受众**：自己编辑看板的任务所有者，以及拿到链接后阅读进展的老板和其他人。**不区分视角**；正式版权限与云端共享尚未实现。
- **六轮用户反馈**：
  1. 首轮确定星图概念。
  2. 二轮：不区分老板/编辑视角；极简黑白；节点可拖动；直接改状态并标明时间。
  3. 三轮：新建任务和添加分组都放左侧竖导航；星图里不要分类，任务放导航；取消“编辑节点”按钮，右侧卡片直接可编辑；不要“添加备注”；星图下方加一条带节点的水平线性进度。
  4. 四轮：每个任务节点默认都是待开始；线性进度线上边记录创建时间、下边记录状态更改时间；页面左右安全区缩小到十分之一；右侧卡片的备注可直接更改，状态更新不检测备注编辑行为；优化左侧导航排版；页面组件改为自适应大小。
  5. 五轮：左右安全区扩大为现在的一倍；横向线性板块靠下对齐；让星图可以上下拉长。
  6. 六轮：**任务和分组的归档要实现**；**任务完成之后在左边导航栏可以归档或者删除**；**当一个任务的所有节点都完成之后，在左侧显示一个绿色对勾表示任务已完成**。
  7. 七轮：**还有节点删除功能**。
  8. 八轮：**把“前置节点 / 用户访谈”“点击文字直接修改 · 失焦自动保存”“仅保存在此浏览器”删掉；下边加一个放文字的框，不需要写名字，以后可能把一些工作链接放进去；左右安全区还是小，尤其是左边，再审阅一下代码看看有没有问题。**
  9. 九轮：**分组说明“验证新用户首周激活路径，为下一季度留存方案提供依据。”需要可编辑；“本周重点 先确认埋点口径，再把引导文案和开发联调推上线”这一句不要；右上角圆形图标和复制演示链接不要，换成导出任务看板 PDF；四个状态做颜色区分：已完成绿色、待开始黄色、进行中橙色、需关注红色。**
  10. 十轮：**这四个状态的icon太不显眼了，全部用圆形吧，大一点。**
  11. 十一轮（当前）：**用户确认采用“GitHub Pages 公网前端 + 我电脑上的本地后端 + HTTPS 隧道”：只要求上班电脑开机时可编辑；下班看不到也没关系。不要再做云数据库、只读快照或下班后仍可查看。**
- **边界**：演示数据均为虚构；改动只保存在当前浏览器 `localStorage` 的 `starmap-demo-v5`，不会同步给其他访问者。

## Direction contract

**THESIS**：一页白纸黑墨的工作星图，左侧是唯一的分组/任务控制台，主体只呈现当前一项任务：黑色星图、记录“创建 → 状态更改”的线性节点带、直接编辑卡片。所有节点从「待开始」起步；备注可直接写但状态时间只认状态按钮；桌面星图可随高度纵向拉长、线性板块贴底。**完成的任务在左侧得到一个绿色对勾，并可从同一条任务行的「⋯」归档或删除；任务和分组都能移入底部的「已归档」区、恢复或永久删除。**

**九轮扩展**：分组标题下的一句说明可直接编辑；顶栏右侧以“导出任务看板 PDF”取代复制链接与头像；四种节点状态以绿/橙/红/黄区分（颜色之外保留图形/文字/线型）；页头不再有“本周重点”。

**OWN-WORLD**：主世界仍是黑白灰——纸底 `#f5f5f2`、白卡 `#ffffff`、午夜黑 `#0b0b0b`。节点四态有固定语义色：**已完成绿、进行中橙、需关注红、待开始黄**（纸面用深色文字/图标 + 浅色软底，黑底图版用亮色图标/连线，进度条用对应实色填充；完整 token 见 DESIGN.md）。除此之外纸面/卡片/侧栏仍用黑白灰；任务完成对勾用已完成的绿色语义。左侧白色导航：全宽叠放的「新建任务 / 添加分组」，分组行有展开箭头，任务缩进；激活分组灰底、激活任务黑底白字。每个分组行、任务行右侧都有一个 26px 的「⋯」更多按钮；菜单为 216px 白底描边浮层，含任务/分组名、归档项（完成后可用，否则禁用并说明“所有节点完成后可归档”/“分组内所有任务完成后可归档”）、删除项（带“永久删除，无法恢复”小字）。左栏底部出现“已归档 N 项”的细线分区：任务行显示绿色小对勾、名称与“任务 · 来自「分组」”；分组行显示名称与“n 项任务 · m 个节点”；每行右侧小字按钮“恢复 / 删除”。星图、备注输入、四个状态按钮、线性条（名称→`创建 YYYY-MM-DD HH:mm`→星标→`更改 YYYY-MM-DD HH:mm`，已选外环/下划线）与 2px 横线保留；两个完成对勾颜色是唯一的新色值。**八轮后的右侧卡片**：顶部任务/状态更新时间 → 标题 → 备注框 → 四个状态按钮 → 卡点/下一步（如有）→ 负责人/计划日期两列 → 一个**无可见标签的工作链接或文字多行框** `#nodeLinkInput`（60px 起步，高至 180px，占位“可粘贴工作链接或文字…”，aria-label“工作链接或文字”，无 label 元素）→ 底部右对齐的下划线文字“删除节点”。卡片不再显示前置节点整行、初始编辑提示行和“仅保存在此浏览器”；`#inlineEditState` 仅保留 `sr-only` 供读屏状态播报。删除确认后若任务变空，星图区变为带 `.map-head`（任务名 + 新建节点按钮）的黑底空状态“这个任务还没有节点”，卡片变为“还没有节点”，线性进度隐藏；列表出现“这个任务还没有节点”的灰色提示。

**STORY**：把任务所有节点点成「已完成」→ 左侧该任务行出现绿色对勾，无进度文字的歧义，按钮无障碍名称带“已完成”。点任务行的「⋯」：此时“归档任务”可点；未完成时它禁用并说明原因。“删除任务”始终可点但会弹确认。点“归档任务”→ 任务离开活动导航、分组进度/节点计数同步减少，左栏底部“已归档”出现该任务与“恢复 / 删除”。恢复后回到原分组并自动选中，绿色对勾仍在；删除已归档任务则永久移除。分组：分组内所有任务完成且至少保留一个其他进行中分组时，分组「⋯」里的“归档分组”可点；归档后整个分组进入已归档区，当前视图切到其他分组；恢复后回到左栏并选中。删除分组确认后永久移除。**在右侧卡片底部的文本框粘贴工作链接或文字**（无字段名），失焦/Tab 即保存并在刷新后保留；框会随内容增高到 180px。**在框下方点“删除节点”**→ 确认后该节点从星图、线性进度、清单消失；其它节点依赖它的前置引用被移除（连线数减少），选中顺延到相邻节点，统计/进度/完成对勾/归档解锁即时重算；取消不改任何东西。删除任务唯一节点后出现空任务状态（星图空、线性隐藏、卡片“还没有节点”、右上仍可新建节点），新建节点恢复为待开始。编辑备注/链接仍不改变状态时间；完成/归档/删节点不改变剩余节点的历史时间。**桌面/手机左右安全区更宽，左侧比右侧更宽松。**

**九轮故事**：点分组标题下那句说明直接改，失焦或 Enter 自动保存并刷新保留。顶栏右侧点“导出任务看板 PDF” → 生成当前分组的打印版看板（概览 + 每个活动任务 + 节点表：备注/工作链接、状态、负责人、计划日期、创建/更改时间），弹出浏览器打印窗口，选择“另存为 PDF”；屏幕上的交互界面不会出现在打印稿里；已归档内容不导出。页面不再有“本周重点”和复制链接/圆形头像。四态颜色在计数、图例、星标、连线、进度条、状态按钮、徽章和打印稿中保持一致：已完成绿、进行中橙、需关注红、待开始黄。

**FIRST VIEWPORT**：桌面 1440×900 仍恰好一屏。初始无完成对勾、无归档分区；每个分组/任务行右侧有低对比度的「⋯」。左侧结构与第五轮相同：品牌、两个全宽按钮、“任务分组 3 组”、3 组 8 任务、底部细线小字与恢复演示数据。右侧页头/概览/星图/线性条保持第五轮尺寸（星图约 363px 高、星图区约 363px、线性板块贴底）；页面左留白 28.08px、右留白 20.16px，顶栏内边距与内容对齐。右侧卡片自上而下是任务/状态更新时间、标题、备注、状态按钮、负责人/日期、一个无标签的空白工作链接/文字框（可见 placeholder），框下右对齐“删除节点”；不再有前置节点行、编辑提示或浏览器保存提示。打开某个任务的「⋯」时浮层显示任务名、禁用的“归档任务”与原因、可用的“删除任务”；完成后相同菜单里“归档任务”可用；归档后左栏底部出现归档区，活动导航相应缩短。手机抽屉内保留同样的分组/任务「⋯」、绿色对勾与归档区；点菜单项后抽屉收起，页面回到顶部，恢复/删除归档项在抽屉中就地反馈。手机卡片底部同样有无标签链接框和“删除节点”，左右留白 12/10px。

**九轮首屏变化**：分组标题下的说明仍是同一句文案，但现在显示为可直接输入的文字域（静止时无边框，悬停/聚焦才出现输入框描边）；其下不再有“本周重点”一行。顶栏右端“导出任务看板 PDF”描边按钮取代旧复制链接与“宁”头像；其余左侧导航、星图（因腾出 22px 页面高度，1440×900 下星图区约 385px 高）、卡片、线性条与安全区保持第八轮。四态颜色已在首屏可见：概览计数/标签、图例、星图待开始黄色星标与虚线、状态按钮浅底状态字，以及打印稿徽章。

**FORM**：grounded candidate 5（星图 / 天体图谱，条带化观测记录），seed: e6dc00e26fdbfbae。九轮把静态分组说明变为可编辑文字域、去掉“本周重点”，顶栏以导出 PDF 取代复制/头像，并给四态建立一致的语义色；打印稿沿用同一黑白纸墨骨架与四态徽章。

**FINISH**：unreviewed and undocumented is unfinished; ends with finish review, verdict, DESIGN.md, and every shipping raster carrying its provenance.

## 六轮验收点

- **完成态推导**：`taskIsComplete(task)` = `task.nodes.length > 0 && task.nodes.every(n => n.status === 'done')`；初始无 `.task-check` / `.nav-task-row.is-complete` / `.nav-archive`。用“添加分组 → 新建任务（只建起点）→ 该唯一节点改为已完成”验证：出现 1 个 `.nav-task-row.is-complete`、绿色对勾（计算色 `rgb(112, 223, 156)` 在激活黑底上 / `rgb(26, 127, 71)` 在白底），任务按钮 `aria-label` 以“，已完成”结尾，分组进度 100%。未全部完成的任务不显示对勾。
- **操作菜单与门控**：每个分组/任务行都有 `[data-nav-menu-trigger]`（26px 按钮，可访问名称 `任务操作：名称` / `分组操作：名称`，`aria-haspopup="true"`、`aria-controls="navMenu"`、`aria-expanded`）。`#navMenu` 是 `<nav>` landmark（不是 dialog），固定在触发按钮右下方并限制在视口内，近底部时向上翻转；打开后焦点落在第一个可用菜单按钮；Escape 关闭并回到触发按钮；点外部、滚动、关抽屉都会关闭。未完成任务：归档禁用 + 说明、删除可用；未完成分组：归档禁用 + 说明、删除可用（除非最后一个分组）；完成的任务/分组归档可用。最后一个活动分组归档与删除都禁用并有说明。
- **归档数据**：`STORAGE_KEY='starmap-demo-v5'`、`version=5`。归档任务：从 `group.tasks` 移到 `group.archivedTasks`，写 `task.archivedAt`，活动导航少一项、分组总节点/完成率少掉该任务；归档分组：从 `state.groups` 移到 `state.archivedGroups`，写 `group.archivedAt`；`#groupTotal` 只数活动分组。保存结构含 `archivedGroups`。旧 v4 键被忽略。
- **已归档区**：左栏滚动区底部 `.nav-archive` 标题“已归档”，计数为已归档分组数 + 活动分组内已归档任务数；任务行有绿色小对勾和“任务 · 来自「分组」”，分组行有“n 项任务 · m 个节点”（含已归档任务时追加说明）。每行有“恢复”与“删除”小按钮（`aria-label` 形如 `恢复任务：名` / `永久删除分组：名`）。恢复任务回原分组并选中，恢复分组追加回 `state.groups` 并选中；绿色对勾与所有节点数据保留。归档无需确认；永久删除弹 `window.confirm`，取消无变化、确认后从数组移除且无法恢复。归档/恢复/删除任务或分组后，若操作的是当前选中项，选择回退到同组下一项或其余活动项，不留悬空选中。
- **持久化闭环**：归档任务 → reload → 已归档区仍有任务；恢复任务 → 归档分组 → reload → 已归档区仍有分组且可恢复；恢复分组 → 选中该分组与已完成任务；删除任务确认后分组为空；空分组可删但不可归档；删除分组确认后 `state.groups` 恢复为三个演示分组。所有这些均纳入 `tools/smoke_test.py`（六轮时为 118 项）。
- **无障碍与视觉**：新增绿色仅用于完成对勾（`--complete-mark`/`--complete-mark-on-dark`）；动作菜单 ≥ WCAG 文本对比；内联 SVG 对勾 `aria-hidden`，状态由文字/aria-label 传达，不只靠颜色。菜单、完成态、归档区、手机抽屉菜单 axe-core 0 WCAG A/AA 违规。前五轮的气泡文字、时间、布局和自适应规则保持不变。

## 七轮验收点：删除节点

- 右侧卡片底部 `.inline-edit-note` 的左半是 `#inlineEditState`，右半 `.detail-inline-actions` 依次是灰字“仅保存在此浏览器”与下划线文字按钮 `#deleteNodeBtn`（文案“删除节点”，`title="删除当前节点"`）。没有新的大按钮、没有图标、不新增顶栏或菜单。
- 点击弹出 `window.confirm`：非最后节点文案为 `删除节点「名」？依赖它的前置关系会一并移除，删除后无法恢复。`；最后一个节点文案说明任务会变空。取消后节点、选中、计数都不变。
- 确认后：`task.nodes.splice(index,1)`；对其余所有节点执行 `deps = deps.filter(id => id !== deletedId)`；`state.selectedNodeId` 设为被删位置的后一个节点，否则前一个，否则 `null`；`touchGroup`、`saveState`、`renderAll` 与 toast“节点已删除”。星图节点、线性条、清单行、组整体进度与四态计数同步。桌面焦点落在新选中星图节点；移动端落到详情卡；空任务时桌面焦点落到“新建节点”。
- 已验证：删除「引导原型」（原 8 节点任务中间项、有 2 个下游依赖）后当前任务剩 7 个节点、线性条 7 个、当前任务依赖边由 9 减为 6，剩余节点 deps 总和 6，组整体进度文案变成“已完成 0 / 16 个节点”，计数 `0/0/0/16`，自动选中「入口设计」且焦点在 `data-node-id="n-entry"`。取消时数组和视图完全不变。
- 已验证：一个只含单节点的任务（先完成得到绿色对勾）删除唯一节点后：`task.nodes.length === 0`、星图无 `.map-node`/无 `#chartStage`、线性面板隐藏、`.task-check` 与 `.nav-task-row.is-complete` 归零、卡片 `.detail-empty` 显示“还没有节点”，任务菜单“归档任务”重新禁用并显示原因；该空任务仍保留在任务树中。点击空星图头部“新建节点”，创建“重新开始”后恢复 1 个 `.map-node`/1 个 `.linear-node`，状态默认待开始。
- `tools/smoke_test.py` 现在共 **129 项**（`test_node_delete` 新增 11 项）；节点删除写入既有 `starmap-demo-v5`，不需要新的存储键。

## 八轮验收点

- **卡片删除项**：`.detail-meta` 只剩负责人/计划日期两列，不再有 `.meta-item-wide` / 前置节点 / 起始节点文案；`.inline-edit-note`、`.detail-inline-actions` 已从 DOM 和 CSS 移除，卡片内看不到“点击文字直接修改”“失焦自动保存”“仅保存在此浏览器”。`#inlineEditState` 仍存在但为 `class="sr-only" role="status"`，初始为空，用于读屏播报；保存/错误/取消均另有 toast（内容保存 toast 为“节点内容已保存”，不再带旧后缀）。前置节点数据 `node.deps`、星图连线、新建节点弹窗的“前置节点”选择仍照常工作。
- **无标签文字框**：卡片在 `.detail-meta` 下方、删除节点上方新增 `<textarea class="detail-link-input" id="nodeLinkInput" data-node-field="links" rows="2" maxlength="2000" placeholder="可粘贴工作链接或文字…" aria-label="工作链接或文字" spellcheck="false">`；没有 `<label for="nodeLinkInput">`，没有可见字段名。样式为 1px 描边、10px 圆角、浅纸底、内边两 10/8px、最小高 60px、最大 180px、自动增高、超出框内滚动；focus 有墨色边和柔和光环。空值不显示任何额外文字。
- **保存行为**：`links` 作为新字段写入节点；种子节点、新建节点、任务模板节点初始化 `links:''`，loadState 为旧数据补空串。`commitInlineField` 对 `links` 做首尾 trim；失焦/change 后保存、更新 `updatedAt` 与组“更新于”，不改 `status`/`statusChangedAt`/`createdAt`；`autoGrowDetailLinks` 在 input/commit/Escape/渲染/resize 时运行；Esc 取消恢复旧值。测试填入三条多行链接并 Tab 后，`node.links` 与 textarea 值一致且高度 >60；reload 后值仍在；保存 toast 不含“仅保存在此浏览器”。
- **安全区最终值**：`--page-gutter-left: clamp(12px, 1.95vw, 32px)`；`--page-gutter-right: clamp(10px, 1.4vw, 24px)`。main 与 topbar 使用同一组左右变量（1440：28.08/20.16px；1920：32/24px；1024：19.97/14.34px；390：12/10px）；`.rail` 水平 padding `clamp(12px, 1.2vw, 18px)`；移动端 topbar/main 不再保留覆盖成小数值的旧 6–10px 或 1.3px padding。桌面/手机 gutter 测试都检查 left > right、topbar 与 main 对齐。
- **代码审阅修复**：① `selectGroup` / `selectNavTask` 的 mobile 分支在 renderAll+menuBtn.focus 后 `window.scrollTo(0,0)`——否则从已向下滚动的位置打开抽屉切换任务，新任务星图会处在固定顶栏之下，拖动节点会点到顶栏。② `--linear-step-min: clamp(118px, 9.3vw, 148px)`（原 124/9.8vw/154）补偿安全区变宽造成的列宽挤压；1440/1280/1920 线性条 8 列全部可见、无箭头、无文字截断，390/320 仍横滚、居中与箭头。③ `.detail-link-input` 最小高 60px（原计划 62）使 1280×800 仍恰好 800px 高；1440×900 仍 900px、星图区约 363px，1920×1080 仍 1080px；1366×768 约 803px 可滚动。④ 移除已废弃 CSS 选择器。
- `tools/smoke_test.py` 现在共 **132 项**；新增/改写的测试覆盖卡片旧行旧提示消失、无标签链接框位置和属性、三条链接保存/自动增高/刷新保留、toast 文案、桌面/手机新安全区和顶栏对齐；手机切任务后滚动回顶的回归由原拖动检查覆盖。除上述改动，前七轮的单一视角、颜色约定、默认待开始、两种时间、备注独立、归档/删除、节点删除、星图拉伸与线性条居中均保持不变。


## 九轮验收点

- **分组说明可编辑**：`#groupSummary` 由 `<p>` 改为自动增高 `<textarea maxlength="240" aria-label="分组说明（可直接编辑）">`，无可见 label，静止透明无边框，hover/focus 出框；值来自 `group.summary`。聚焦记录原值，输入自动增高，失焦 / `change` 提交、Enter（非 Shift）提交，Shift+Enter 换行，Esc 还原并 toast“修改已取消”。提交 trim 后若变化：写 `group.summary`、`touchGroup`（“更新于 刚刚”）、saveState（v5）、renderOverview、toast“分组说明已保存”；刷新后仍有新值。新建分组默认说明仍可编辑。
- **“本周重点”移除**：`.group-focus`、`#groupFocus`、`.focus-label/.focus-star` 从 HTML/CSS 删除；`group.focus` 在 createSeedGroups、normalizeGroup、新建分组对象中一律不保留（旧种子 buildSeedGroups 内原字面量在运行时被 delete）。页面文本不再含“本周重点”或“先确认埋点口径，再把引导文案和开发联调推上线。”。
- **顶栏**：`.topbar-actions` 只有 `#exportPdf.export-btn`（图标 `#i-download`，文案“导出任务看板 PDF”，描边白底圆角 9px，hover 黑底白字）；`#copyLink`、`copyLink()`、`.copy-btn`、`.avatar` 全部删除。`exportBoardPdf()` 先 `renderPrintReport()` 再 `window.print()`；`beforeprint` 也会重建报告，所以 Ctrl+P 一致。没有云端/自动 PDF 文件生成——依靠浏览器打印窗口“另存为 PDF”。
- **打印报告**：屏幕隐藏的 `section#printReport` 在打印时成为唯一可见内容（`body > *:not(.print-report)` 隐藏），`@page { size:A4 landscape; margin:11mm 12mm }`；内容为品牌、分组名/周期/可编辑说明、整体进度/四态计数，按 `group.tasks` 顺序渲染 `.print-task`（不含已归档、不含归档任务），每个任务一张 `.print-table`：列“节点 / 备注 / 工作链接”“状态”“负责人”“计划日期”“时间（创建+更改）”；状态徽章使用四态色；包含完成任务的“已完成”绿标；页脚生成时间与当前分组说明。已验证初始分组产生 3 个 `.print-task`、17 行节点，文字含分组/3 任务/说明/四列表头/当前分组页脚；打印媒体下 `.print-report` display block 且 `.app` display none，回屏恢复。`docs/task-board-export-sample.pdf` 是两页 A4 横向 PDF 示例（已用 PDF 渲染验证，含四态与多行链接）。
- **四态颜色 token**（:root）：done `#1a7f47` / bright `#70df9c` / fill `#2e9d61` / soft `#edf8f1`；todo `#7a5200` / bright `#f1d36b` / fill `#e0bd45` / soft `#fbf3d5`；doing `#a8450a` / bright `#ffb069` / fill `#e8872f` / soft `#fff0de`；blocked `#b42318` / bright `#ff9292` / fill `#d24e41` / soft `#fdeae7`。`--complete-mark` / `--complete-mark-on-dark` 改为引用 done 的 ink/bright，确保对勾、状态文案、进度和 PDF 同色。JS `STAR_PALETTES`：night 的 doneFill/doingFill/blockedGlyph/todoStroke/todoCore 用 bright；paper 用 ink。`hatch-diamond` 的需关注斜纹也改红（tone-paper 深红、night 亮红）。`.edge-*` 及箭头改为对应 bright 色（虚线/点线保留），`.edge-active` 仍白。`.progress-seg` 用 fill 色，blocked 仍斜纹。`.count.status-* .count-label`、`.legend-item.status-*` 用语义色。`.status-option[data-set-status]` 用 CSS 自定义属性设定 ink/soft/border，未选状态对应软底+状态色字，`aria-pressed=true` 用状态 ink 实底+白字；`.status-badge.status-*` 用软底/描边/状态色字，todo 仍虚线、blocked 红斜纹。`.attention-box` 边与斜纹背景改红。PDF status badge 同构。所有颜色同时保留形状/文字/虚线斜纹等非颜色编码。
- **无障碍**：axe-core 复测 0 违规——第一次发现已完成未选按钮文字对浅绿底对比度 4.43:1，改用更浅的 done-soft `#edf8f1` 后通过（4.63:1）；其他状态文字/按钮/徽章对比度通过。`#groupSummary` 有 aria-label，聚焦/保存可用键盘。
- **测试/文档**：`tools/smoke_test.py` 共 **142/142** 通过（新增 `test_board_extras`：复制/头像移除并出现导出按钮、本周重点移除、说明 textarea 可编辑并刷新保留、四态颜色计算值、完成后按钮/进度变绿、导出报告 3 任务 17 行并调用 print、打印媒体切换与回屏、无 console 错误）。README/PRODUCT 更新为九轮；截图重拍为当前态，`docs/task-board-export-sample.pdf` 与 `print-preview.png`/`print-preview-page1.png` 为打印稿证据。


## 十轮验收点（取代前文关于星形/菱形/旋转轨道图标的描述）

- **全部圆形、统一尺寸档位**：`starMark(status, tone)` 的红/绿/橙/黄图标现在都以 SVG `<circle cx="12" cy="12" r="10">` 为实心底：已完成圆+勾，进行中圆+播放三角，需关注圆+感叹号，待开始圆+内圆点。旧的五角/四角星形外轮廓、`.hatch-diamond` 菱形斜纹、`.alert-glyph` 类、`.star-mark.status-doing::after` 旋转轨道与 `star-orbit` keyframes 全部删除（CSS 中旧选择器亦删除）。徽章/提示框的红色斜纹背景保留，但不再是图标。
- **配色**：`STAR_PALETTES.night`: doneFill `#70df9c` / doneInk `#0b0b0b`；doingFill `#ffb069` / doingCore `#0b0b0b`；blockedFill `#ff9292` / blockedGlyph `#2a0808`；todoFill `#f1d36b` / todoCore `#3a2a00`。`paper`: doneFill `#1a7f47` / doneInk `#ffffff`；doingFill `#a8450a` / doingCore `#ffffff`；blockedFill `#b42318` / blockedGlyph `#ffffff`；todoFill `#e0bd45` / todoCore `#5e4000`。JS 不再有 `todoStroke` 与旧 `blockedGlyph` 语义（现在 `blockedFill` 与 `blockedGlyph` 成对）。
- **尺寸（最终实测）**：桌面星图节点 28px（旧22）；线性进度圆 26px（旧22），外层白盘 28px（旧24），`.linear-marker` margin-top 5px、`.linear-track::before top: 53px`（旧52）；图例 22px（旧17）；状态按钮 22px（旧16）；概览计数 21px（旧17，手机18 旧15）；轻量节点链接 22px（旧18）；手机节点按钮 22px（旧18）；桌面状态徽章 18px（旧13）；手机列表内的嵌套徽章图标 22px（`.ml-node-btn .star-mark` 与 `.status-badge .star-mark` 同权重、后者媒体规则在后而生效；徽章随内容变宽，已确认无页面横向溢出）；卡点框图标及其栅格首列 22px（旧17）；手机星图 26px（旧21）。
- **布局回归（最终）**：1440×900 仍恰好 900，星图区约 381.8px（大图标让线性条多 4–5px 高）；1280×800 仍 800（星图区约 314.9）；1920×1080 仍1080；1366×768 约785；390×844 约1756；320×720 约1813 且无横向溢出；1024 堆叠约1309。全任务/断点测试通过。
- **测试**：`tools/smoke_test.py` 新增 `test_circle_icons`（7 项），共 **149/149** 通过：所有初始场景 `.star-mark` 的首个 SVG 子节点是 `r=10` circle（无 polygon）、旧 `.hatch-diamond/.alert-glyph` 为0，桌面各尺寸（28/21/22/22/26）、图例 night fill 四色、按钮 paper fill 四色、节点改 doing/blocked/done 时圆变 #ffb069/#ff9292/#70df9c、清单可见徽章 kinds 四态且宽 18 且圆、手机 26/18/22/26 且 scrollWidth=390、无 console 错误。旧测试 `linear-track::before top` 从52更新为53，颜色检查把旧 `todoStarStroke` 改为 `todoStarFills`（`#f1d36b` + `#3a2a00`）。axe 复测 0 违规（桌面初始/blocked/done/清单，手机初始/blocked）。README/PRODUCT 更新到十轮；截图全部重拍。
- **保留**：四态语义色、可编辑分组说明、导出 PDF、星图/线性条/卡片交互与两套时间、无标签链接框、删除节点、归档/恢复/删除、单视角和左栏导航、安全区数值与移动端回顶修复。PDF 报告中的状态徽章仍为文字+软底色胶囊（没有 app 内圆形图标），保持上轮合同。


## 十一轮：可选本地共享后端（在职提交，不改变默认本地演示）

### 用户确认的边界
- 前端继续部署 GitHub Pages，任何人从外网用完整共享链接打开；后端/数据放“这台电脑”，不买云服务器。
- 只要求**上班时电脑开机**可查看、可编辑；下班电脑关机后看不到没关系；不做只读快照、不做 GitHub 自动推送、不做 24 小时在线。
- 用户同意本地 Node 服务方案；无个人账号体系（第一版），所有持有完整共享链接且服务在线的人都能查看与编辑。

### 架构与文件
- 前端仍是零依赖静态页；新增 `share-core.js`（UMD：浏览器 `window.StarmapShare`，Node 可 `import`）与根 `config.js`（`window.STARMAP_CONFIG = { apiBase: "" }`，GitHub Pages 上填 HTTPS 隧道地址，**不写密钥**）。`index.html` 的 defer scripts 顺序 `config.js → share-core.js → app.js`。
- `server/`：`server.mjs` 入口（启动/打印本机 `#key=` 链接、SIGINT 清理）；`app.mjs` HTTP/CORS/静态白名单/鉴权；`store.mjs` SQLite（`node:sqlite` DatabaseSync，WAL）；`validate.mjs` 字段/长度/状态/唯一 ID 校验；`restore.mjs` 恢复历史；`seed-board.json` 初始演示数据（3 组 8 任务 39 节点，全 todo）；`tests/server.test.mjs` 8 项 Node 测试；`start-board.cmd`、`start-tailscale-funnel.cmd`；`package.json` 无第三方依赖，`npm start`/`npm run test:server`/`npm run test:shared`/`npm test` 脚本；`.nojekyll`；`.gitignore` 加入 `server/data/`。文档 `docs/shared-mode.md` 写部署、隧道、密钥、备份、恢复。
- 默认只有本地演示：`config.js apiBase` 为空且无 `#api=&key=` 时不进入共享模式，继续用 `starmap-demo-v5`；149 项旧测试仍全过。共享模式由 `StarmapShare.resolveConfig` 根据 `window.STARMAP_CONFIG.apiBase`/`#key=`/`#api=` 进入；本机 127.0.0.1/localhost 页面带 key 时可用同源；带 key 但非本机且无 apiBase 时显示“共享服务地址还没配置”（missing-api）；有 apiBase 无 key 时显示“需要完整的共享链接”。
- 共享模式数据层：`state.groups`/`archivedGroups` 为唯一共享内容；`selectedGroupId/selectedTaskId/selectedNodeId/view` 是每浏览器本地 UI，存 `starmap-ui-v6`。共享版**不写 `starmap-demo-v5`**；页面每 ~1.5 秒 `GET /api/board` 轮询；保存用 `PUT /api/board`（`{baseRevision, board}` + `X-Board-Key`）。所有已有 mutation 调 `saveState()`；共享模式下 `saveState` 只写 UI 偏好并把看板快照入队，由同步器发送。
- 服务端：GET `/api/health` 公开（无数据）；`/api/board` GET/PUT 需 `X-Board-Key`（timingSafeEqual）；GET 返回 `{revision, board, updatedAt, conflicts, serverTime}`。PUT 校验 `baseRevision`、完整 board；若 baseRevision 等于当前版本直接接受；若过期且历史里有该 revision，则 `StarmapShare.threeWayMerge(base, local, current)` 合并（对象/带 id 的数组合并、`.deps` 作为集合合并；不同字段自动合并；同字段冲突本地最新保存者胜出并列入 `conflicts`；删除按本地/远端三路判定；合并结果再次校验）。服务器单进程同步 SQLite 事务；每次保存 `revision+1`；`board_revisions` 保留最近 2000 版（含 conflicts_json）；`GET /api/board` 附当前 revision 的 conflicts；无效数据 400，超大 body 413，错误/缺失 key 401，过期历史 409。`GET /api/revisions`（需 key）列最近版本。`store.restoreRevision` 以新 revision 写入旧内容。`server/restore.mjs --list/--to <rev>`。
- 服务端静态白名单（GET/HEAD）：`/`→`/index.html`，仅 `/index.html,/styles.css,/app.js,/share-core.js,/config.js` 与 `/assets/favicon.svg`、`/assets/fonts/*`；`/server/*`、`server/data/*`、SQLite/密钥/服务端源码在 HTTP 下 404（单测验证）。CORS：OPTIONS 204，允许 Content-Type/X-Board-Key/Accept；默认 `*`（密钥仍必需），可用 `STARMAP_ALLOWED_ORIGINS` 限制（非允许来源 preflight 403 no ACAO）。缓存：API no-store；字体 immutable；其他 no-cache。监听默认 `127.0.0.1:8787`；环境变量 `STARMAP_PORT/DATA_DIR/KEY/ALLOWED_ORIGINS`。首次启动生成 28 字节随机 access-key 到 `server/data/access-key.txt`（gitignored）并打印本机带 key 链接。
- 前端共享 UI：新增屏幕阅读器友好的离线/加载门 `#sharedGate`（`hidden` 默认，`role=alertdialog aria-modal=true`，卡片 `tabindex=-1`），标题/说明/“重新连接”按钮 `#sharedRetryBtn`。加载态“正在连接共享看板…”；网络断开/保存失败“共享看板暂时离线”（retry 可见 + 说明）；错误密钥“共享链接已失效”（无重试）；缺 key“需要完整的共享链接”；已配置 apiBase 但无 key 同；缺 apiBase“共享服务地址还没配置”；`invalid`“这次修改没有保存成功”。门显示时 `.app` + `.skip-link` 设 `inert`，隐藏时移除并焦点回到 `#main`（若此前焦点在门内）。字体含新文案已 rebuild（654.8 KB font-faces）。
- 同步状态：`#syncStatus` 在页脚（role=status aria-live=polite，默认 hidden），仅共享模式显示；`#localOnlyNotice` 隐藏；`#footNotice` 改为“共享看板 · 改动实时保存并同步给所有访问者”；左栏 `.rail-demo` 改“共享看板 / 改动实时保存给所有访问者”；`#resetDemo` 隐藏（`resetDemo()` 也 guard）；`.rail` aria-label 改共享说明。状态文案：connecting“正在连接共享服务…”、saving“正在保存…”、synced“已同步 · HH:mm”、offline“共享服务离线 · 修改尚未保存”、missing“等待共享链接”。状态点：6px 圆点；synced 实心；saving/connecting 呼吸动画；offline/missing 空心描边。样式 `shared-gate`：固定铺满纸色背景、白卡（max 500px，纸阴影，18px 圆角，移动 16px）、serif 大标题 24→36px、描述、描边重试按钮、细线备注。保持黑白纸墨，无新颜色。
- **保存/合并/重连语义（实现）**：`sharedQueueLocalBoard` 对比 pending/inflight/base，避免仅选中切换触发保存。flush 带当前 revision；成功后若期间有新 pending，用 `threeWayMerge(sent, pending, response.board)` 合并后继续 flush；否则应用服务器 board。`sharedApplyServerBoard` 在远端变化时：若当前有活动输入框/分组说明，捕获其 value+选区，替换 state 并 renderAll 后恢复该输入框焦点/文字/选区（保持用户正在输入的内容），否则直接 render；同时保留本地 UI 选择（失效则回退）。同字段冲突和状态保存成功分别以 toast 提示；保存失败：sending 复位、恢复 pending，离线门 + inert 锁；`sharedRetry(manual)` 若 pending 直接重发，否则 GET 最新；`sharedTick` 每 1.5s：在线则 poll，离线且非 authFailed/blockedError 自动重试；`online`/`visibilitychange` 也触发；`beforeunload` 在 pending/sending 时提示。服务器 409 stale 时接收服务端最新并明确 toast（不假装保存）；invalid 则显示“这次修改没有保存成功”。`sharedPoll` 仅在 connected、非 sending/loading/retrying/pending 时执行；版本小于等于忽略。
- **新增测试**：`tools/shared_smoke_test.py` 20 项全部通过（临时复制静态前端到独立 HTTP 来源模拟 GitHub Pages 跨域，config.js 指向真实临时 Node 服务；两个 Playwright 上下文）：跨域连接、共享模式提示/reset 隐藏、不写旧 key（只 UI key）、A 改 B 1.5s 内可见并同步状态、新浏览器上下文读取服务器持久化、正在输入的备注不被远端状态更新冲掉且最终合并、同字段冲突双方提示与最后保存胜出、abort PUT 后离线门/无假成功/Retry 恢复 pending、真实停服门+inert+焦点在重试、自动重连并恢复数据、错误 key 门、缺 key 门、无意外 console/page error。`node --test server/tests/server.test.mjs` 9 项通过：鉴权/健康检查/静态私有文件 404/持久化/过期基线不同字段合并/并发新增节点与状态/同字段冲突/非法字段 400+超大 413/CORS 允许来源限制/历史列表与恢复/共享 deps 合并。旧 `tools/smoke_test.py` 仍 **149/149**（共享分支不改变 file:// 本地演示）。截图 `.impeccable/review/shared-synced.png`（跨域共享编辑后的桌面首屏，页脚同步状态 & 左栏共享看板）、`shared-offline.png`（1440×900 离线门）、`shared-sync-conflict.png`（冲突提示）；均已产生，最终截图见评审。旧十轮 32 张 review 截图仍代表本地演示模式（默认未配置 apiBase 走同一 UI；共享模式只多状态/门）。
- **面向文档的已知边界**：本机单 SQLite、无账号/成员权限/只读链接/速率限制/云端备份；密钥即能力，完整链接持有人可改；无下班快照；无服务器端定时备份（版本历史 2000 版在 DB 内，备份需复制 `server/data/`）；共享模式轮询 1.5 秒不是 WebSocket；同字段冲突本地最新保存胜出（不是自动语义合并文字），并给双方 toast；正在输入的控件被远端删除时本地文字会丢失并 toast；数据在单个 `board.sqlite`；HTTP 本地服务默认仅 127.0.0.1，HTTPS 由 Tailscale/Cloudflare 隧道负责，需用户一次性配置，密钥如果写进 config.js 或提交需避免；静态 Pages 根目录会用 GitHub Pages 发布 `server/` 源码但 `server/data` 被 gitignore（部署时必须确认没提交密钥/数据库）。`280px` 等此前布局 ceilings 未变（共享门新增固定层不参与主页面流式布局）。


### 十一轮评审后修正（当前代码事实）
- **原生对话框与离线门**：`showSharedGate()` 在显示门前主动关闭仍然打开的 `#nodeDialog` / `#taskDialog` / `#groupDialog`。原因是 `showModal()` 的 top layer 会盖过任何 z-index，之前只 inert `.app`/`.skip-link` 会让对话框继续可编辑。E2E 在三个对话框分别打开时断网，验证门出现时 `dialog.open === false`、`.app` inert。门不可关闭；打开期间被关闭的对话框丢失输入，用户需重连后重填。
- **归档作为同一集合合并**：`threeWayMerge` 在比对前把 `groups`+`archivedGroups` 扁平为带内部 `__location` 的一组，把每组的 `tasks`+`archivedTasks` 扁平为带 `__location` 的 keyed 数组，合并后再拆回原结构（并去掉 `__location`）。因此「A 过期时编辑节点名，B 同时把任务/分组归档」的结果是**唯一的归档条目**，并保留 A 的修改，而不是同时在两个数组里造成 duplicate id / 400。旧 `flatten` 字段不进入返回 board/验证器。新增 Node 测试覆盖任务归档与分组归档两个场景（现在 9 项 server 测试）。
- **超大保存**：`BoardStore.MAX_BOARD_BYTES = 1_500_000`（看板 JSON）；HTTP 请求体上限 `2_000_000`。`BoardTooLargeError` → HTTP 413 `{error:'board_too_large'}`；`share-core` 把 413 映射 `code:'too_large'`。前端显示 gate state `too-large`：“看板内容超过了大小上限”（retry 可见；说明给出 1.5 MB / 请求体 2 MB 上限），设置 `blockedError` 停止自动重试；手动“重新连接”会清掉未保存的超大修改并读取服务端最新版本。不再以普通 500 进入自动离线重试循环。Node 校验测试现在覆盖 750 节点有效超限 board 的 413。
- **Node 最低版本**：`package.json engines.node >=22.13.0`；README/PRODUCT/docs/shared-mode/DESIGN 统一写 Node 22.13+（22.5–22.12 的内置 SQLite 还需要实验开关）。本机验证 Node 24.20。
- **预览**：`docs/preview-shared.png` 已等 reveal 动画结束（`chartStage` clip none/opacity 1）后重拍，星图右缘完整可见。其余 review 图不因这些修复改变视觉。
- **当前测试数**：旧本地演示 149/149；Node server tests 9/9；shared E2E 18/18（增加：三个对话框打开时断网均被门关闭；413 超大门状态与手动重连恢复）。Reviewer round-11 material fixes 1–5 全部处理。


## 十二轮验收点：可编辑链接与只读查看链接

### 用户请求
“这个完整的共享链接是啥意思，我们没必要做这种防着别人的行为，因为知识内部使用，算了防一下也行，那就做一个可编辑和不可编辑的链接吧。”

### 实现
- **两把密钥、两条链接**：`server/data/access-key.txt` 仍是可编辑密钥（已发出的可编辑链接密钥不变）；新增自动生成的 `server/data/view-key.txt`（28 字节 base64url，file mode 600）作为只读密钥。`server/store.mjs` 新增 `loadOrCreateViewKey`，`server/app.mjs` 的 `startBoardServer` 返回 `accessKey` / `viewKey` / `localViewUrl`；`/api/board` GET 的响应增加 `role: "edit" | "view"`。服务端 `keyRole(req)` 常量时间比对两把 key：未知 key 401；只读 key 可 GET `/api/board`，PUT 返回 403 `{error:"read_only"}`，`/api/revisions` 返回 403；编辑 key 仍全部可用。只读密钥不能通过删除/归档等间接写入（变更走 PUT）。`STARMAP_VIEW_KEY` 可显式覆盖只读 key；viewKey 必须不同于 editKey。
- **前端只读模式**：`shared.role` 来自 GET 的 `role`；`isReadOnlyView()`；`applySharedRoleChrome()` 切换 `html.is-readonly`，页脚 `footNotice` 改 “共享看板 · 只读查看”，左栏 rail-demo 改 “只读查看 / 编辑请使用可编辑链接”，`setSyncStatus` 的 synced 文本改 “只读查看 · 已同步 · HH:mm”、offline 改 “共享服务离线 · 只读查看不可用”。`applyReadOnlyUi()` 每次 `renderAll` 后执行：标题/备注/工作链接/负责人/计划日期 `readOnly=true`、分组说明 textarea `readOnly=true`、`.status-option` 全部 disabled、#deleteNodeBtn 隐藏、placeholder 改只读文案（“暂无备注”“暂无工作链接或文字”“暂无分组说明”）、detailPanel aria-label “节点详情（只读）”、groupSummary aria-label “分组说明（只读）”、status options aria-label “节点状态（只读）”。`renderMap` 图例提示改“只读查看 · 点击节点查看进展”，`renderList` 副标题改“只读查看，点击任意节点在右侧查看详情”，空状态文案也不提新建/编辑。CSS `html.is-readonly` 隐藏 `.rail-actions`、`.new-node-btn`、`.nav-more-btn`、`.archive-action`、`.detail-footer-actions`，去掉字段 hover 编辑态、禁用日期选择器图标、disabled 状态按钮保持原样无 hover 反馈、节点 cursor default。打开节点/任务/分组对话框与 `beginNodeDrag` 都有只读 guard；`sharedQueueLocalBoard` 在只读时直接 return；`captureSharedActiveField` 只读时不捕获；若异常收到 `read_only` 错误则回到只读角色并 toast“这是只读链接，不能保存修改”。只读页面仍可点选节点、切换任务/分组/视图、导出 PDF、实时轮询（1.5s）收到编辑链接的修改；`saveState` 只存本地 UI 偏好。
- **Workday 输出**：`server/workday.mjs` 同时读取两把 key，写入 `server/data/edit-link.txt` / `view-link.txt`（旧 `share-link.txt` 保留为可编辑链接），终端分别打印“可编辑链接”和“只读查看链接”。`server/server.mjs` 启动时也打印本机可编辑/只读 URL。现有可编辑密钥不变，因此之前发出的可编辑链接仍有效；只读链接是新的 `#key=`。
- **修复 config 缓存坑**（本轮实现 workday 时发现并修正）：`server/workday.mjs` 的 `writeConfig` 曾匹配到 config.js 注释里的示例 `apiBase` 而非对象属性，导致线上一度仍为 empty apiBase；现正则只匹配行首缩进的对象属性（`^\s*apiBase`），`waitForPages` 用同样捕获值精确比对。`index.html` 的 config loader 从静态 `<script src="config.js" defer>` 改成同步 `document.write('<script src="config.js?ts=' + Date.now() + '"><\/script>')`，每次加载绕过 GitHub Pages/浏览器对旧隧道 URL 的 10 分钟缓存；`share-core.resolveConfig` 对 `file:` 协议且无 key 时始终返回本地演示模式（即使 config.js 已填 apiBase），所以双击 index.html 的本地演示仍保留。
- **测试**：Node server tests 仍 9/9，新增断言：GET 编辑 key `role:'edit'`、GET 只读 key 200 `role:'view'` 同 board、只读 PUT 403 `read_only` 且 revision 不变、只读 `/api/revisions` 403、两把 key 不同。Shared E2E 18→20 项：新增只读链接界面检查（readonly class、字段 readOnly、4 个 status 全 disabled、无可见 new-node/nav-more、rail-actions/delete display none、只读状态与文案）与只读链接实时同步/服务端 403 检查（曾用只读 key 直接 PUT → 403 `read_only`；编辑页改标题后只读页收到、再改回；截 `.impeccable/review/shared-readonly.png`）。旧 demo 149 项不变且通过。
- **Docs/部署**：README/PRODUCT/docs/shared-mode updated (two link names, roles, counts 20, 轮换 per key, workday output files). GitHub Pages repo `daiuuuuu/starmap-board` is public and deployed; `config.js` runtime is auto-committed by workday script. The workday process is currently running during work hours and serves both links; after 下班 shutting down shows offline as before. Reviewer may need to re-review read-only UI/role enforcement and docs.
- **Known ceilings**：permission is link-level only (`edit`/`view`), no per-person accounts/audit/revocation; view-only UI relies on front-end role plus server-side 403 enforcement; readOnly fields remain tab-focusable (for screen reader reading) but not editable; read-only link can still export PDF (same data, read-only access); if only edit key rotated without replacing view key, old view link still valid (documented); mode determined by key from URL/hash; no link expiry. Previous shared-mode ceilings remain.

## 十二轮后运行维护：Quick Tunnel 过期自愈
- 2026-12-22 早晨用户未关机但页面离线；本机 workday/server 进程仍在，cloudflared 日志循环 `ERR Register tunnel error ... Unauthorized: Tunnel not found`。原因：Cloudflare Quick Tunnel 是临时隧道，约一天后会被回收，旧 URL 不再有效，而之前的 workday 只在上线时发布一次。
- `server/workday.mjs` 已加入看门狗：15 秒一次公网 `/api/health`；日志出现 `Tunnel not found` 立即 `rotateTunnel()`，cloudflared 进程意外退出或连续两次公网健康检查失败也触发；自动 kill 旧隧道、新建 Quick Tunnel、等公网健康、写 `config.js`、git commit/push、等 GitHub Pages 显示新 apiBase，然后继续。两把 `#key` 不变，分享链接不变；已打开标签页需刷新读取新 config.js。期间短暂离线 1–3 分钟。源码 `workday.mjs` `startWatchdog/rotateTunnel/publishUrl`；README 与 docs/shared-mode 已补充说明。页面 UI/读写逻辑/role 不变，测试计数仍 149/9/20；这是一个部署运维修复，不新增视觉。

## 十三轮：替换看板数据为 A–G 工作清单
- 用户给出 A–G 共 42 项任务，要求“帮我把这些任务上看板，之前展示的任务全部删掉”。
- 已通过编辑链接 API PUT 新 board（revision 8→9）：7 个组 A–G、42 个任务、每个任务 1 个同名起始节点（全部 todo/未分配/空日期），旧 8 个任务和归档清空。组名、任务名保留编号；组说明取破折号后文字；任务标题原样保留（含 B2 括号说明等）。旧 board JSON 备份在 `server/data/board-backup-before-ag-tasks.json`；SQLite 历史仍保留。
- `server/seed-board.json` 替换为新数据；旧演示种子移至 `server/tests/fixture-board.json`，Node 测试以 `seedPath`、shared E2E 以 `STARMAP_SEED_PATH` 继续用 fixture，149/9/20 计数不变。`server/app.mjs` 支持 `STARMAP_SEED_PATH`。
- 共享模式（edit 与 view）隐藏 `.sample-tag`（旧“示例数据 · Sample”），星图角标改为“工作星群 · Work map”；本地 demo 保持示例标签与旧演示节点（149 测试所依赖）。新 board 首屏截图 `docs/preview-new-tasks-board.png`；view 链接仍只读。没有新设计 token/组件；数据变更。

## 十四轮：从会话记录回填任务过程（数据整理，无 UI/设计变更）
- 用户问能否看到其他会话并希望把“没有过程”的任务补齐。可读取本机 `~/.dsh/sessions`（541 份日志；重点 91 个业务主会话，并补读 default-workspace 零散会话）和 WorkBuddy `.workbuddy/extract/` 24 份萃取摘要；未读本机之外的聊天/邮箱。
- 通过可编辑密钥 PUT：revision 9→10（初版叠加）→11（5 节点内缩布局）→12（只修证据路径）；42 任务由 42 个同名起始节点扩展为 182 个过程节点，3–5 个/任务；141 done / 15 doing / 7 blocked / 19 todo。所有节点 `createdAt` 取会话/文件日期，`statusChangedAt` 统一 2026-12-22 10:53，owner 孔得宇。默认选中逻辑（blocked→doing→todo→首个）会自动展示当前待办/卡点；桌面 42 个任务逐一点过无节点重叠/越界。
- 内容结构：`server/seed-board.json` 更新，新增 `docs/session-process-enrichment-2026-12-22.md`（来源会话、42 行任务过程链、边界说明）；旧看板与单节点版备份在 gitignored `server/data/`。`README.md` 已链接。任务状态、数字与日期为按证据的初步标注，所有内容可在看板直接改。
- 文档补充：PRODUCT 第十四轮、README、surface brief（本段）。未改 UI/CSS；`docs/preview-new-tasks-board.png` 更新为 4 节点过程版首屏。测试辅助旧演示 fixture 不变，149/9/20 记录沿用（本轮未改代码逻辑，未重跑完整测试）。

- 2026-12-22 用户要求“负责人全部换成孔得宇”：通过编辑链接 API 将 182 个节点 owner 全部由周宁改为孔得宇（revision 13→14），保留用户自己刚改的 A1 末节点 status=blocked 与 group A updated=刚刚；`server/seed-board.json` 同步；预览图重拍显示孔得宇。

- 2026-12-22 用户补充“负责人默认是孔得宇”：`app.js` 的 `USER` 常量改为 `孔得宇`（新建节点表单 `#nodeOwner` 默认值、新建任务模板节点 owner、空负责人回退均走此常量），`index.html` `#nodeOwner` placeholder 同步；回归 149/149、20/20，浏览器实测新建节点默认负责人显示孔得宇。原演示种子里的字面量「周宁 / 数据组」等仍为 demo fixture；线上 182 节点全部已是孔得宇。

## 十五轮：任务名称可重命名
- 用户：“任务名称也要能重命名”。不新增视觉体系：沿用 native `<dialog>` + `.sheet-dialog` 表单、现有 `btn`/`icon-btn`/`field-error` 与墨色 HUD 风格。
- 入口两处：① 任务行「⋯」菜单第一项 `navMenuButton({action:'rename-task', label:'重命名任务', hint:'只改名称，节点与进度不变'})`；② 星图标题栏 `.map-head` 中新增 28px `.task-rename-btn` 铅笔按钮（`i-edit` 新 SVG symbol，1.8 描边；`aria-label="重命名任务：<task>"`，`title="重命名任务"`，与“新建节点”并排、`map-task-head` 之后）。空任务标题栏也提供。只读模式 CSS 隐藏 `.task-rename-btn` 并 guard。
- 弹窗 `#renameTaskDialog`：标题「重命名任务」、说明「只改任务名称，任务里的节点、负责人和进度不受影响。」、`#renameTaskName` 预填并全选（maxlength=100 与 server 上限一致）、取消 / 保存名称；空白校验显示 `#renameTaskNameError` “请填写任务名称。”并 `aria-invalid`，输入即清除；等值保存直接关闭不写。原生 dialog 的 Esc、backdrop、`data-close-dialog` 统一生效；`showSharedGate` 和 backdrop 关闭列表都纳入 `renameTaskDialog`；取消关闭后焦点回到对应 `.nav-task`。
- 保存：`handleRenameTaskSubmit` → `task.name=name`、`touchGroup(group)`、`saveState()`（shared 时 queue 到 `/api/board`；冲突合并按 task id 保留改名）、`renderAll()`、`focusCurrentNavSelection()`、toast “任务名称已保存”；若从非选中任务菜单改名，会切到该任务并默认选中 blocked/doing/todo 节点。不改节点/状态/负责人/时间。
- 验证：149/149 demo、20/20 shared 全量回归通过；手动 Playwright 在本地演示和临时共享栈测过：标题栏按钮打开预填弹窗、空值拦截、菜单改名同步左栏+标题+server、再次通过菜单还原、reload 持久化、只读链接无入口；320–768 响应式布局测试仍通过。未改线上 board 数据（用户 14:00 前的编辑保持）。

## 运维修复：重复启动 EADDRINUSE（2026-12-22 16:54）
- 用户双击 `start-shared-workday.cmd` 报 `listen EADDRINUSE 127.0.0.1:8787`。排查：10:01 由助手启动的旧 workday 实例（PID 31440）及其 server（37760）和 cloudflared（29772）仍在运行，端口 8787 健康；用户再次启动时新 node server 退出 EADDRINUSE，而旧 `waitLocalHealth()` 只读 `/api/health` 成功、误把旧服务当新服务，随后还多启动了一条 tunnel，最后由 server exit 回调 shutdown 报错。此时旧实例的页面其实仍在线（health 200）。
- 修复 `server/workday.mjs`：新增 `localBoardHealth()` 与 `stopOldBoardIfRunning()`；在启动新服务前若发现 `starmap-board` 健康响应，用 PowerShell `Get-NetTCPConnection` 定位 8787 占用 PID → `Get-CimInstance` 验证是 `node.exe` 且命令行匹配 `server[\/]+server\.mjs` → `Stop-Process`，等旧 health 消失/端口释放后再启动新 server 与新 tunnel，并更新 config.js / Pages。`waitLocalHealth()` 改为在 health 返回后再检查新 spawned server 仍活着，避免把旧实例当新实例。非 Windows 不自动杀进程，会提示先结束旧进程；端口被其他程序占用仍会报错。旧实例收到 server exit 后由其 `shutdown(1)` 清理旧 cloudflared。
- 实测：在旧 10:01 实例仍运行时启动新 workday → 输出“检测到旧的本机看板服务仍在 8787 端口运行，正在先停掉旧实例并重新启动… / 旧实例已停止，继续启动新的共享看板。” → 新隧道 `encouraged-greeting-freeze-adventure.trycloudflare.com` → GitHub Pages 生效 → 编辑/只读链接恢复连接；旧 job 已结束。README / docs/shared-mode 增补说明。未改页面 UI/数据；链接不变。

## 运维修复 2：隧道 URL 误抓 api.trycloudflare.com（12-22 晚~12-23 早）
- 12-23 09:49 旧后台 workday job 以 exit 0 结束：用户早上双击脚本，新的 `stopOldBoardIfRunning` 成功接管（它停掉旧 server → 旧 workday 退出）。新实例 09:49 启动并上线；09:52 助手又以修复版重启一次，当前隧道 `healthy-interim-alcohol-cleveland.trycloudflare.com`，Pages 已更新，live edit 连接正常（09:53 已同步，30 个任务）。
- 旧 job 输出暴露问题：12-22 17:56 起公网健康检查两次失败后 watchdog 进入重建；cloudflared 请求失败时 stderr 有 `failed to request quick Tunnel: Post "https://api.trycloudflare.com/tunnel": EOF`，旧 URL 正则 `/https:\/\/[a-z0-9-]+\.trycloudflare\.com/` 把 `api.trycloudflare.com` 当成隧道地址，随后 `waitForPublicHealth` 对 api 根报 HTTP 405 直到超时，再重试；多轮无效重建、无隧道时仍保留旧健康判断，产生了 18:05~04:24 多次有效 tunnel URL 轮换并一直运行到用户早上重启。没有把 api.trycloudflare.com 写进 config.js（公开健康检查失败拦住了），但造成大量无效日志/重建。
- 修复 `server/workday.mjs`：`startTunnel` 的 consume 中先识别 `Your quick Tunnel has been created!` 公告行（`quickTunnelAnnounced`），只在该区块内提取 URL，且拒绝 `https://api.` 开头；cloudflared 未分配 URL 即退出时 `resolveTunnelUrl(null)`，`waitForTunnelUrl` 立即抛错并让调用方重试；`rotateTunnel` 重建失败改为 5s 指数退避到 60s。重启后正常生成 `healthy-interim-alcohol-cleveland.trycloudflare.com`，Pages 已显示，edit/只读链接验证通过。
- README / docs/shared-mode 已补充“只认公告块里的隧道地址”和“指数退避”。未改用户看板数据（live 任务数 30，用户最新编辑保持）。

## 十六轮：自动发现新隧道地址（旧标签页自愈）
- 用户问“为什么还是连不上？”排查：公共 tunnel 与 Pages config 在 09:57/09:59 均正常；Playwright 新上下文（含 Edge）能连并已同步。检查用户 Edge 窗口/历史：其标签页最后导航是 09:49:39 的 edit 链接，窗口标题仍是旧的“增长实验 · 星图工作看板”，是 09:49 工作台换隧道前加载的旧页面（旧 config 指向已停隧道），所以停在离线门；不是当前服务故障。提示用户 Ctrl+F5 或关掉重开。
- 同时为根治“以后隧道换了旧标签还连不上”，`app.js` 增加 `refreshSharedConfigIfChanged(force)`：仅在共享模式 ready、key 存在、且没有 hash `#api=` 覆盖时；在 `sharedRetry` 发起请求前先 `fetch('config.js?ts=' + now, {cache:'no-store', signal: AbortController 4s})`，解析独立行 `apiBase:`，若与 `shared.config.apiBase` 不同则更新并继续本轮重试；失败等待 10 秒节流，手动重试强制立即检查。不会写 pending 数据丢失；只改 API 地址，key 不变。`sharedTick`/visibility 已有逻辑会自动触发重试。
- 验证：用临时共享栈（`shared_smoke_test.Stack`）+ 路由模拟首个 config 是死地址、之后返回正确地址：页面出现离线门后自动读到新 config、切回并同步，无需刷新（约 1-2 秒）；`node --check app.js`，demo 149/149、shared 20/20 全过。未改 board 数据。README/docs/shared-mode 补充自动发现说明。

## 十六轮补充：星图节点标题完整显示
- 用户：“星图里的中文文字有的被压缩掉了，我希望在星图里能够全部显示”。基线审计 30 任务 122 节点，**64 个**节点标题因 `.node-title { max-width:121px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }` 被截断（手机右列更甚）。
- 修正 `styles.css`：`.node-title` 改为 `white-space:normal; overflow-wrap:anywhere; text-wrap:balance;`，保留 13px/600、121px 最大宽度（手机 12.5px、108px）；允许标题按完整内容换行，不再出现省略号。未改节点位置、拖拽坐标、边线算法或数据（`drawEdges` 仍按实际 DOM rect 测量）。
- 手机布局补丁（`@media max-width:760px`）：`.map-node { width:max-content; max-width:min(154px, 42vw) }`，`.node-title { max-width:min(108px, calc(42vw - 48px)) }`。原因：绝对定位节点右列原先 shrink-to-fit 时受“left 到容器右缘”剩余宽度限制，390 宽时标题列只剩 ~83px，换成 5–6 行窄柱。显式 `max-content` + 视口上限后，A2 右列 154px / 2 行，所有卡片落在星图内；320–760 保持 42vw 上限防溢出。
- 验证：2560 视口全量 30 任务 122 节点 = **0 截断 / 0 重叠 / 0 出界**；demo `python tools/smoke_test.py` **149/149**（含 768/390/360/320 布局 clean）；新预览 `docs/preview-star-map-wrapped-titles.png`。视觉：多行标题平衡换行，不破坏星点/边线；移动端右列不再被挤窄。DESIGN.md 节点说明与 README 特性表同步。

- 发现 Edge 已打开标签普通刷新后仍可能读到 GitHub Pages 缓存的旧 `styles.css`（max-age 600），导致只能看到旧截断样式；将 `index.html` 中的样式表改为 `styles.css?v=20261224-wrap-titles`，下次刷新 HTML 即可强制新样式。用户当前已打开的旧页面仍需手动刷新一次（Edge 窗口被 Windows 拒绝前台激活，不能由助手触发硬刷新）。

## 十七轮：计划对账（2026-12-24）
- 用户：“你再整理一下我们的计划，有的计划明显是对不上的，你能明白吗” → 确认“全部都可以改，根据我们现在的真实会话为准”。本次不改 UI/代码；直接校正共享看板数据（r149→r151，30 任务/122 节点 → 8 分组/31 任务/137 节点；状态 95 done / 7 doing / 10 blocked / 25 todo）。
- 依据：DSH 12/23 投流数据与环境配置分析（三方向、好视频=起量+成本达标+可持续、量效双合格、四人全量/最近十条复评、目标成本待确认）；12/23 广告投放后台可拉取数据查询（本地推跑通 31 户/78,840.04 元，AD 0 消耗、千川/小红书/腾讯广告/快手缺授权；抖音来客客资两项不是投流）；12/22–24 投流数据拉取/AIGC 每日更新（08:30/09:00；12-24 157 条/135 有数据/255,183.99 元/250 转化）；A5/A7/A8 最近证据到 10-30~12-17。
- 操作：① 新建「投流行为指导」（整理正确投流行为→输出规范→下一批对照→复盘）；「投流行为管理」重写为评价侧 6 节点（好视频口径、全量复评、最近10条、目标成本 blocked、数据成熟复评 doing、落地管理动作 todo）。② 1./2./3. 三条数据任务、设计师派单从模板改为真实步骤；审片后续维护与 AIGC 全自动任务补目标/说明/链接，日期统一；周宁两节点改孔得宇。③ A5-5 blocked / A7-5 doing / A8-4 todo（依会话证据纠正用户之前全部标 done 的矛盾）。④ C2 目标与 blocked 末节点接回调研、C6 补四复评进展；H 组名统一「H｜外部问题解决」。⑤ 清理两处遗留模板 next。日期倒挂清零、负责人全部孔得宇、无占位。
- 验证：2560 视口 137 节点 0 截断/0 重叠/0 出界；demo 149/149；`server/seed-board.json` 已同步；备份 `server/data/board-before-plan-cleanup-2026-12-24.json`（本机）；文档 `docs/plan-reconciliation-2026-12-24.md`、预览 `docs/preview-plan-reconciled-2026-12-24.png`。用户已打开的页面会由共享轮询直接收到新数据。
