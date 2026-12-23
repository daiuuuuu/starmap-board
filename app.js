(() => {
  'use strict';

  const STORAGE_KEY = 'starmap-demo-v5';
  const UI_STORAGE_KEY = 'starmap-ui-v6';
  const shareApi = window.StarmapShare || null;
  const shareConfig = shareApi
    ? shareApi.resolveConfig(window.STARMAP_CONFIG || {}, window.location)
    : { enabled: false, ready: false, apiBase: '', key: '' };
  let shared = null;
  let lastSharedConfigCheck = 0;
const USER = '孔得宇';
  const STATUS_ORDER = ['done', 'doing', 'blocked', 'todo'];
  const STATUS = {
    done: { label: '已完成' },
    doing: { label: '进行中' },
    blocked: { label: '需关注' },
    todo: { label: '待开始' }
  };
  const STAR_PALETTES = {
    night: {
      doneFill: '#70df9c', doneInk: '#0b0b0b',
      doingFill: '#ffb069', doingCore: '#0b0b0b',
      blockedFill: '#ff9292', blockedGlyph: '#2a0808',
      todoFill: '#f1d36b', todoCore: '#3a2a00'
    },
    paper: {
      doneFill: '#1a7f47', doneInk: '#ffffff',
      doingFill: '#a8450a', doingCore: '#ffffff',
      blockedFill: '#b42318', blockedGlyph: '#ffffff',
      todoFill: '#e0bd45', todoCore: '#5e4000'
    }
  };
  const STATUS_EDITOR_ORDER = ['todo', 'doing', 'blocked', 'done'];
  const TEMPLATE_NODES = {
    four: [
      { name: '需求确认', desc: '和相关信息方对齐目标、范围与完成标准。', next: '约上相关信息方，把目标、范围和完成标准写清楚。', w: [104, 250] },
      { name: '方案设计', desc: '把需求转化为可执行、可验收的方案。', next: '整理一版可讨论的方案，标出需要拍板的选项。', w: [304, 134] },
      { name: '执行推进', desc: '按方案推进，并在过程中留下关键进展。', next: '确认负责人和开始时间，按计划推进。', w: [530, 328] },
      { name: '验收复盘', desc: '对照目标验收结果，记录有效做法与待改进项。', next: '提前准备验收清单，完成后补充复盘结论。', w: [754, 164] }
    ],
    single: [
      { name: '明确下一步', desc: '先写下这项任务当前最需要推进的一件事。', next: '写清这一步要产出什么、由谁完成。', w: [270, 250] }
    ]
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const pad2 = (number) => String(number).padStart(2, '0');
  const dateToISO = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  const todayISO = (offset = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return dateToISO(date);
  };
  const formatDate = (iso) => {
    if (!iso) return '未定';
    const parts = String(iso).split('-');
    if (parts.length !== 3) return iso;
    return `${Number(parts[1])}月${Number(parts[2])}日`;
  };
  const nowStamp = () => {
    const date = new Date();
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  };
  const formatStamp = (stamp) => {
    const match = String(stamp || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})/);
    if (!match) return stamp || '未记录';
    return `${Number(match[1])}年${Number(match[2])}月${Number(match[3])}日 ${pad2(Number(match[4]))}:${match[5]}`;
  };
  const formatCompactStamp = (stamp) => {
    const match = String(stamp || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})/);
    if (!match) return stamp || '未记录';
    return `${match[1]}-${pad2(Number(match[2]))}-${pad2(Number(match[3]))} ${pad2(Number(match[4]))}:${match[5]}`;
  };
  const addMinutesToStamp = (stamp, minutes) => {
    const match = String(stamp || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})/);
    if (!match) return stamp;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), Number(match[4]), Number(match[5]) + minutes);
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  };
  const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isNarrow = () => window.matchMedia('(max-width: 760px)').matches;

  function note(author, time, text) {
    return { author, time, text };
  }

  function buildSeedGroups() {
    return [
      {
        id: 'growth',
        name: '增长实验',
        period: '12月15日 — 1月9日',
        updated: '12月21日 09:42',
        summary: '验证新用户首周激活路径，为下一季度留存方案提供依据。',
        focus: '先确认埋点口径，再把引导文案和开发联调推上线。',
        tasks: [
          {
            id: 'onboarding',
            name: '新用户引导优化',
            goal: '让新用户在 3 分钟内完成第一个关键动作，提升首周激活率。',
            due: '2027-01-09',
            nodes: [
              {
                id: 'n-align', name: '需求对齐', status: 'done', owner: USER, due: '2026-12-15',
                pos: { w: [104, 246] }, deps: [],
                desc: '与增长、产品对齐激活口径：新用户注册后 24 小时内完成首个项目创建，即视为激活。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月15日 16:20', '口径已对齐：激活只统计注册后 24 小时内完成首个项目创建的用户，分享回流不计入。')]
              },
              {
                id: 'n-interview', name: '用户访谈', status: 'done', owner: USER, due: '2026-12-17',
                pos: { w: [270, 406] }, deps: ['n-align'],
                desc: '访谈 5 位上周注册的新用户，梳理首次创建项目时卡住的步骤。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月17日 18:05', '5 位里有 4 位停在模板选择页，不知道空白项目该写什么。模板入口需要前置。')]
              },
              {
                id: 'n-prototype', name: '引导原型', status: 'done', owner: USER, due: '2026-12-18',
                pos: { w: [292, 108] }, deps: ['n-align'],
                desc: '完成 3 步引导原型，采用“模板优先”入口并保留空白创建。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月18日 15:40', '方案 A（模板优先）通过评审，保留 3 步节奏：选模板 → 建项目 → 邀同事。')]
              },
              {
                id: 'n-entry', name: '入口设计', status: 'done', owner: USER, due: '2026-12-19',
                pos: { w: [450, 398] }, deps: ['n-interview'],
                desc: '确定注册完成页的主入口与次级入口，让“用模板开始”成为默认路径。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月19日 11:30', '主按钮改为“选个模板开始”，次级文字链接保留“创建空白项目”。')]
              },
              {
                id: 'n-copy', name: '引导文案', status: 'doing', owner: USER, due: '2026-12-23',
                pos: { w: [530, 124] }, deps: ['n-prototype', 'n-entry'],
                desc: '把 3 步引导压缩成清楚的动作提示：选模板、建项目、邀请同事。',
                next: '12月23日前完成两轮文案压缩，并用 5 位新用户做快速可读性验证。', waiting: '', impact: '',
                notes: [
                  note('周宁', '12月20日 17:40', '首轮文案已完成，正在把第 2 步提示从 34 字压到 22 字以内。'),
                  note('周宁', '12月19日 14:15', '标题统一用动词开头；第 3 步弱化邀请，不阻断首次创建。')
                ]
              },
              {
                id: 'n-track', name: '埋点方案确认', status: 'blocked', owner: '周宁 / 数据组', due: '2026-12-24',
                pos: { w: [624, 386] }, deps: ['n-prototype'],
                desc: '确认关键事件口径与上报时机，避免上线后无法判断每一步的转化。',
                next: '12月23日前锁定埋点口径。',
                waiting: '数据组确认「模板选择」上报口径。',
                impact: '灰度期无法拆分转化来源，联调顺延 1 天。',
                notes: [
                  note('周宁', '12月21日 09:42', '已把事件清单发给数据组，等「模板选择」上报口径的确认；它会影响灰度转化拆分。'),
                  note('周宁', '12月20日 16:08', '先按现有清单在测试环境埋点，正式上报字段等数据组回复后再锁定。'),
                  note('陈璐（数据组）', '12月20日 15:10', '收到，我明天上午和数据同事确认后回复你。')
                ]
              },
              {
                id: 'n-dev', name: '开发联调', status: 'todo', owner: '周宁 / 前端', due: '2026-12-30',
                pos: { w: [738, 236] }, deps: ['n-copy', 'n-track'],
                desc: '前端接入引导组件，完成文案、埋点与跳转的联调。',
                next: '等文案定稿和埋点口径确认后开始联调，预计 2 个工作日。', waiting: '', impact: '',
                notes: [note('周宁', '12月19日 10:25', '已排入下周开发队列；埋点口径确认后开始联调，预计 2 个工作日。')]
              },
              {
                id: 'n-rollout', name: '灰度验收', status: 'todo', owner: USER, due: '2027-01-06',
                pos: { w: [838, 98] }, deps: ['n-dev'],
                desc: '先向 10% 新用户开放，核对激活率与分步转化，再全量发布。',
                next: '上线前先锁定灰度名单和验收口径，观察 3 天转化数据再决定是否全量。', waiting: '', impact: '',
                notes: [note('周宁', '12月18日 17:00', '灰度名单按注册时间切分 10%，验收口径以埋点方案确认后的字段为准。')]
              }
            ]
          },
          {
            id: 'invite',
            name: '邀请有礼 2.0',
            goal: '把老带新从一次性活动变成可持续的邀请链路。',
            due: '2027-01-16',
            nodes: [
              {
                id: 'iv-review', name: '方案复盘', status: 'done', owner: USER, due: '2026-12-12',
                pos: { w: [104, 254] }, deps: [],
                desc: '复盘第一版邀请活动的参与率与奖励成本，找出拉新后未激活的原因。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月12日 16:45', '第一版带来 312 位注册，但只有 28% 完成首个项目；奖励集中在“被邀请人注册”，缺少激活激励。')]
              },
              {
                id: 'iv-cost', name: '成本测算', status: 'done', owner: USER, due: '2026-12-17',
                pos: { w: [294, 394] }, deps: ['iv-review'],
                desc: '测算双向奖励在不同参与规模下的成本上限。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月17日 14:30', '按 500 人参与测算，双向奖励成本约为第一版的 1.7 倍，仍在预算内。')]
              },
              {
                id: 'iv-config', name: '活动配置', status: 'doing', owner: USER, due: '2026-12-24',
                pos: { w: [334, 124] }, deps: ['iv-review', 'iv-cost'],
                desc: '配置邀请关系绑定、奖励发放条件与防刷规则。',
                next: '先把“被邀请人激活后 7 天”的发放条件配完，再用测试账号走一遍全链路。', waiting: '', impact: '',
                notes: [note('周宁', '12月20日 16:20', '基础活动规则已配置完；奖励发放条件还差“被邀请人激活后 7 天”这一条。')]
              },
              {
                id: 'iv-share', name: '分享链路开发', status: 'todo', owner: '周宁 / 前端', due: '2026-12-30',
                pos: { w: [560, 344] }, deps: ['iv-config'],
                desc: '实现分享海报、邀请码识别与注册后的邀请关系回填。',
                next: '奖励规则锁定后进入开发，先打通邀请码识别与邀请关系回填。', waiting: '', impact: '',
                notes: []
              },
              {
                id: 'iv-test', name: '小流量测试', status: 'todo', owner: USER, due: '2027-01-08',
                pos: { w: [774, 152] }, deps: ['iv-share'],
                desc: '邀请 50 位老用户参与测试，观察邀请、注册、激活与奖励领取的每一步转化。',
                next: '测试前准备好埋点看板与问题反馈入口，目标回收 30 份有效反馈。', waiting: '', impact: '',
                notes: []
              }
            ]
          },
          {
            id: 'attribution',
            name: '渠道归因看板',
            goal: '让每个渠道带来的注册与激活都能被看见，为投放决策提供依据。',
            due: '2027-01-23',
            nodes: [
              {
                id: 'at-inventory', name: '数据源盘点', status: 'done', owner: USER, due: '2026-12-14',
                pos: { w: [108, 250] }, deps: [],
                desc: '列出官网、内容平台与活动页的全部线索来源，确认哪些能拿到 UTM 参数。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月14日 17:10', '共 7 个来源，其中 5 个能稳定带上 UTM；线下活动目前靠人工登记。')]
              },
              {
                id: 'at-metric', name: '指标口径对齐', status: 'doing', owner: '周宁 / 运营', due: '2026-12-26',
                pos: { w: [318, 124] }, deps: ['at-inventory'],
                desc: '统一定义来源、注册、激活与有效线索四个指标的口径。',
                next: '12月25日前开一次 30 分钟口径会，把“有效线索”的判定与行业拆分方式定下来。', waiting: '', impact: '',
                notes: [note('周宁', '12月20日 14:50', '已和运营对齐注册、激活两个结果指标；“有效线索”是否按行业拆分还没定。')]
              },
              {
                id: 'at-dashboard', name: '看板搭建', status: 'todo', owner: '周宁 / 数据组', due: '2027-01-06',
                pos: { w: [540, 330] }, deps: ['at-metric'],
                desc: '把来源、注册、激活与留存串成按周可看的渠道看板。',
                next: '口径定稿后先出“来源—周—转化”三张表的最小版本，再补图表。', waiting: '', impact: '',
                notes: []
              },
              {
                id: 'at-accept', name: '验收', status: 'todo', owner: USER, due: '2027-01-13',
                pos: { w: [754, 160] }, deps: ['at-dashboard'],
                desc: '与增长负责人逐页验收，确认每张图都能回答一个渠道问题。',
                next: '验收时带上三个真实渠道案例，逐项核对数字与筛选条件。', waiting: '', impact: '',
                notes: []
              }
            ]
          }
        ]
      },
      {
        id: 'website',
        name: '官网改版',
        period: '12月8日 — 1月16日',
        updated: '12月20日 17:30',
        summary: '重写首页叙事与案例库，让第一次到访的客户更快理解我们能做什么。',
        focus: '首屏文案是当前主线；案例库的结构先定，再谈迁移。',
        tasks: [
          {
            id: 'home-narrative',
            name: '首页叙事重写',
            goal: '用一条清晰的价值主线，重写首页从首屏到行动召唤的叙事。',
            due: '2027-01-08',
            nodes: [
              {
                id: 'hn-audit', name: '内容盘点', status: 'done', owner: USER, due: '2026-12-10',
                pos: { w: [106, 252] }, deps: [],
                desc: '梳理现有首页、产品页与销售话术，找出重复和互相矛盾的价值表达。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月10日 17:25', '盘点了 6 个页面和 2 份销售手册，首页有 3 处价值主张不一致。')]
              },
              {
                id: 'hn-outline', name: '叙事大纲', status: 'done', owner: USER, due: '2026-12-16',
                pos: { w: [290, 118] }, deps: ['hn-audit'],
                desc: '确定“问题—做法—证据—行动”的首页主线，并给每屏分配一个信息任务。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月16日 16:10', '大纲通过评审：首屏只讲一句话，案例后置为证据。')]
              },
              {
                id: 'hn-copy', name: '首屏文案', status: 'doing', owner: USER, due: '2026-12-23',
                pos: { w: [322, 402] }, deps: ['hn-outline'],
                desc: '重写首屏标题、副标题与主按钮，让访客在 10 秒内理解我们为谁解决什么问题。',
                next: '12月23日前完成两版标题，并邀请 5 位非团队同事做一次快速盲测。', waiting: '', impact: '',
                notes: [note('周宁', '12月20日 15:20', '已出两版标题，A 版更具体，B 版更有情绪；正在补五人盲测。')]
              },
              {
                id: 'hn-design', name: '首页设计稿', status: 'todo', owner: '周宁 / 设计', due: '2026-12-29',
                pos: { w: [566, 262] }, deps: ['hn-copy'],
                desc: '把定稿文案落入首屏与三大能力区，完成桌面端设计稿。',
                next: '等首屏文案定稿后开始，优先完成桌面端，再适配移动端。', waiting: '', impact: '',
                notes: [note('周宁', '12月18日 11:00', '设计排期已预留 3 个工作日，先不动首屏，等文案定稿。')]
              },
              {
                id: 'hn-review', name: '评审定稿', status: 'todo', owner: USER, due: '2027-01-06',
                pos: { w: [762, 132] }, deps: ['hn-design'],
                desc: '与创始人、销售负责人走查设计稿，确认后交付开发。',
                next: '提前一天发出评审材料，会上只记录待改项与负责人。', waiting: '', impact: '',
                notes: []
              }
            ]
          },
          {
            id: 'case-library',
            name: '案例库重构',
            goal: '把散落的案例整理成可筛选、可复用的内容库。',
            due: '2027-01-12',
            nodes: [
              {
                id: 'cl-audit', name: '案例盘点', status: 'done', owner: USER, due: '2026-12-09',
                pos: { w: [110, 260] }, deps: [],
                desc: '整理现有 18 个案例的行业、场景、结果与可公开程度。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月9日 16:30', '18 个案例里 11 个可公开，4 个需客户确认，3 个暂不适合对外。')]
              },
              {
                id: 'cl-ia', name: '信息架构', status: 'doing', owner: USER, due: '2026-12-22',
                pos: { w: [310, 392] }, deps: ['cl-audit'],
                desc: '按行业、场景与结果三种入口，重新定义案例库的导航与筛选。',
                next: '先用 5 张旧案例卡片做一次分类验证，再决定第二层筛选是“场景”还是“结果”。', waiting: '', impact: '',
                notes: [note('周宁', '12月20日 11:40', '行业入口已确定；现在在比较“按场景”和“按结果”哪个更适合做第二层。')]
              },
              {
                id: 'cl-template', name: '模板设计', status: 'todo', owner: '周宁 / 设计', due: '2026-12-30',
                pos: { w: [540, 140] }, deps: ['cl-ia'],
                desc: '设计统一案例模板，突出客户问题、做法与可验证的结果。',
                next: '等信息架构确认后开始，先做详情页模板，再做列表页。', waiting: '', impact: '',
                notes: []
              },
              {
                id: 'cl-migrate', name: '内容迁移', status: 'todo', owner: USER, due: '2027-01-09',
                pos: { w: [746, 318] }, deps: ['cl-template'],
                desc: '按新模板迁移并校对 18 个案例，补齐缺图的旧案例。',
                next: '迁移前先锁定首批 6 个重点案例，分批完成并逐条校对。', waiting: '', impact: '',
                notes: []
              }
            ]
          },
          {
            id: 'mobile-review',
            name: '移动端走查',
            goal: '在真实手机上走通首页、案例库与联系页，修掉会影响转化的体验问题。',
            due: '2027-01-09',
            nodes: [
              {
                id: 'mr-list', name: '走查清单', status: 'done', owner: USER, due: '2026-12-12',
                pos: { w: [108, 250] }, deps: [],
                desc: '整理首页、案例库、联系页在手机上的关键路径与验收项。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月12日 15:00', '清单共 14 项，覆盖首页、案例库和联系页三个关键路径。')]
              },
              {
                id: 'mr-first', name: '首轮走查', status: 'done', owner: '周宁 / 设计', due: '2026-12-18',
                pos: { w: [318, 116] }, deps: ['mr-list'],
                desc: '用 390px 与 360px 两种宽度走一遍完整路径，记录阻断裂点。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月18日 17:50', '发现 6 个问题：其中 2 个会影响用户提交表单，其余为裁切与间距问题。')]
              },
              {
                id: 'mr-fix', name: '问题修复', status: 'todo', owner: '周宁 / 前端', due: '2026-12-27',
                pos: { w: [538, 330] }, deps: ['mr-first'],
                desc: '修复导航遮挡、案例图裁切和表单键盘遮挡三类问题。',
                next: '优先处理阻断提交表单的键盘遮挡，再修视觉裁切。', waiting: '', impact: '',
                notes: []
              },
              {
                id: 'mr-retest', name: '复测上线', status: 'todo', owner: USER, due: '2027-01-05',
                pos: { w: [754, 160] }, deps: ['mr-fix'],
                desc: '在真机上复测修复项，确认后合并发布。',
                next: '等修复完成后，约产品在 iOS 与 Android 各复测一遍。', waiting: '', impact: '',
                notes: []
              }
            ]
          }
        ]
      },
      {
        id: 'delivery',
        name: '客户交付',
        period: '12月1日 — 1月20日',
        updated: '12月20日 19:30',
        summary: '完成青禾保险数据迁移，并做好上线后的回访与验收。',
        focus: '迁移演练已完成，盯紧本周四的正式切换窗口。',
        tasks: [
          {
            id: 'migration',
            name: '青禾保险数据迁移',
            goal: '把历史保单与理赔数据无损迁移到新工作台，并完成双轨核对。',
            due: '2026-12-28',
            nodes: [
              {
                id: 'mg-scope', name: '迁移范围确认', status: 'done', owner: USER, due: '2026-12-03',
                pos: { w: [108, 248] }, deps: [],
                desc: '确认首批迁移的保单、理赔与客户资料范围，并标记不迁移的历史附件。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月3日 18:05', '首批迁移 2024 年以来的有效保单与理赔记录，历史影像附件暂不迁移。')]
              },
              {
                id: 'mg-clean', name: '数据清洗', status: 'done', owner: '周宁 / 数据组', due: '2026-12-08',
                pos: { w: [286, 396] }, deps: ['mg-scope'],
                desc: '去重客户记录、统一日期与金额格式，生成可核对的清洗报告。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月8日 19:20', '清洗后共 83,114 条客户与保单记录，合并重复客户 412 条。')]
              },
              {
                id: 'mg-map', name: '映射校验', status: 'done', owner: '周宁 / 数据组', due: '2026-12-11',
                pos: { w: [306, 120] }, deps: ['mg-scope'],
                desc: '把旧系统字段映射到新工作台，抽样 200 条做双向校验。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月11日 17:45', '字段映射表 v1.2 已定稿，抽样 200 条的双向校验全部通过。')]
              },
              {
                id: 'mg-rehearsal', name: '演练迁移', status: 'done', owner: USER, due: '2026-12-17',
                pos: { w: [532, 270] }, deps: ['mg-clean', 'mg-map'],
                desc: '在预发环境完整演练一次，记录耗时、失败条目和回滚步骤。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月17日 20:10', '预发演练完成：82,416 条迁移成功，12 条异常已人工修正，完整回滚用时 11 分钟。')]
              },
              {
                id: 'mg-cutover', name: '正式切换', status: 'doing', owner: '周宁 / 数据组', due: '2026-12-24',
                pos: { w: [760, 128] }, deps: ['mg-rehearsal'],
                desc: '在周四 22:00 的维护窗口执行正式切换，并在 2 小时内完成首轮核对。',
                next: '12月23日 18:00 前冻结旧系统写入，切换前再核对一次 12 条异常记录的修正结果。', waiting: '', impact: '',
                notes: [note('周宁', '12月20日 19:30', '切换窗口已确认：12月24日 22:00—24:00。回滚快照和核对脚本已准备好。')]
              }
            ]
          },
          {
            id: 'handover',
            name: '上线回访与验收',
            goal: '收集首批用户的真实反馈，完成上线后的验收闭环。',
            due: '2027-01-15',
            nodes: [
              {
                id: 'ho-guide', name: '回访提纲', status: 'done', owner: USER, due: '2026-12-15',
                pos: { w: [110, 252] }, deps: [],
                desc: '围绕首次使用体验、数据核对与待解决问题，准备 6 个开放式问题。',
                next: '', waiting: '', impact: '',
                notes: [note('周宁', '12月15日 15:30', '提纲已和客户成功同事过了一遍，增加了“第一次对账体验”的追问。')]
              },
              {
                id: 'ho-calls', name: '首批回访', status: 'doing', owner: USER, due: '2026-12-29',
                pos: { w: [314, 384] }, deps: ['ho-guide'],
                desc: '回访 5 位首批使用者，记录真实阻碍与可复用的经验。',
                next: '本周完成 3 位已接通用户的回访，剩余 2 位约在 12月28日。', waiting: '', impact: '',
                notes: [note('周宁', '12月20日 14:10', '已完成 2/5，财务团队最关心的是月结对账能不能一键导出。')]
              },
              {
                id: 'ho-list', name: '问题清单', status: 'todo', owner: USER, due: '2027-01-06',
                pos: { w: [548, 150] }, deps: ['ho-calls'],
                desc: '把回访中发现的问题按影响范围与紧急程度整理成清单。',
                next: '每完成一次回访当天补录问题，避免周五集中回忆。', waiting: '', impact: '',
                notes: []
              },
              {
                id: 'ho-accept', name: '验收归档', status: 'todo', owner: USER, due: '2027-01-13',
                pos: { w: [764, 320] }, deps: ['ho-list'],
                desc: '与客户确认验收范围，归档交付文档与回访结论。',
                next: '提前准备验收清单，把未关闭问题逐项标明负责人和时间。', waiting: '', impact: '',
                notes: []
              }
            ]
          }
        ]
      }
    ];
  }

  function createSeedGroups() {
    const groups = buildSeedGroups();
    const createdBases = {
      onboarding: '2026-12-14 09:00',
      invite: '2026-12-11 14:00',
      attribution: '2026-12-13 15:00',
      'home-narrative': '2026-12-09 10:30',
      'case-library': '2026-12-08 15:00',
      'mobile-review': '2026-12-11 09:30',
      migration: '2026-12-02 10:00',
      handover: '2026-12-14 14:00'
    };
    for (const group of groups) {
      group.archivedTasks = [];
      delete group.focus;
      for (const task of group.tasks) {
        const base = createdBases[task.id] || '2026-12-10 09:00';
        task.nodes.forEach((node, index) => {
          const createdAt = addMinutesToStamp(base, index * 9);
          node.createdAt = createdAt;
          node.status = 'todo';
          node.statusChangedAt = createdAt;
          node.updatedAt = createdAt;
          node.links = '';
          delete node.notes;
        });
      }
    }
    return groups;
  }

  function defaultSelectionForTask(task) {
    if (!task || !task.nodes.length) return null;
    return (task.nodes.find((node) => node.status === 'blocked')
      || task.nodes.find((node) => node.status === 'doing')
      || task.nodes.find((node) => node.status === 'todo')
      || task.nodes[0]).id;
  }

  function normalizeTask(task) {
    if (!task || !Array.isArray(task.nodes)) return null;
    for (const node of task.nodes) {
      if (!node || typeof node.id !== 'string') return null;
      if (!STATUS[node.status]) return null;
      if (!node.pos || !Array.isArray(node.pos.w)) return null;
      node.deps = Array.isArray(node.deps) ? node.deps : [];
      delete node.notes;
      if (node.pos.m && (!Array.isArray(node.pos.m) || node.pos.m.length !== 2
        || node.pos.m.some((value) => typeof value !== 'number' || !Number.isFinite(value)))) {
        delete node.pos.m;
      }
      node.statusChangedAt = typeof node.statusChangedAt === 'string' && node.statusChangedAt
        ? node.statusChangedAt
        : '2026-12-19 10:00';
      node.createdAt = typeof node.createdAt === 'string' && node.createdAt
        ? node.createdAt
        : node.statusChangedAt;
      node.updatedAt = typeof node.updatedAt === 'string' && node.updatedAt
        ? node.updatedAt
        : node.createdAt;
      node.links = typeof node.links === 'string' ? node.links : '';
    }
    return task;
  }

  function normalizeGroup(group) {
    if (!group || typeof group.id !== 'string' || !Array.isArray(group.tasks)) return null;
    const tasks = [];
    for (const task of group.tasks) {
      const normalized = normalizeTask(task);
      if (!normalized) return null;
      tasks.push(normalized);
    }
    group.tasks = tasks;
    group.archivedTasks = Array.isArray(group.archivedTasks)
      ? group.archivedTasks.map(normalizeTask).filter(Boolean)
      : [];
    group.summary = typeof group.summary === 'string' ? group.summary : '';
    delete group.focus;
    return group;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.groups)) return null;
      const groups = saved.groups.map(normalizeGroup).filter(Boolean);
      if (!groups.length) return null;
      const archivedGroups = (Array.isArray(saved.archivedGroups) ? saved.archivedGroups : [])
        .map(normalizeGroup).filter(Boolean);
      const group = groups.find((item) => item.id === saved.selectedGroupId) || groups[0];
      const task = group.tasks.find((item) => item.id === saved.selectedTaskId) || group.tasks[0] || null;
      let node = task && task.nodes.find((item) => item.id === saved.selectedNodeId);
      if (!node && task) node = task.nodes.find((item) => item.id === defaultSelectionForTask(task)) || null;
      return {
        groups,
        archivedGroups,
        selectedGroupId: group.id,
        selectedTaskId: task ? task.id : null,
        selectedNodeId: node ? node.id : null,
        view: saved.view === 'list' ? 'list' : 'chart'
      };
    } catch (error) {
      return null;
    }
  }

  function loadSharedUiState() {
    try {
      const raw = localStorage.getItem(UI_STORAGE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return null;
      return {
        selectedGroupId: typeof saved.selectedGroupId === 'string' ? saved.selectedGroupId : null,
        selectedTaskId: typeof saved.selectedTaskId === 'string' ? saved.selectedTaskId : null,
        selectedNodeId: typeof saved.selectedNodeId === 'string' ? saved.selectedNodeId : null,
        view: saved.view === 'list' ? 'list' : 'chart'
      };
    } catch (error) {
      return null;
    }
  }

  function saveState() {
    if (shared) {
      try {
        localStorage.setItem(UI_STORAGE_KEY, JSON.stringify({
          selectedGroupId: state.selectedGroupId,
          selectedTaskId: state.selectedTaskId,
          selectedNodeId: state.selectedNodeId,
          view: state.view
        }));
      } catch (error) { /* shared mode: selection is only a local convenience */ }
      sharedQueueLocalBoard();
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 5,
        groups: state.groups,
        archivedGroups: state.archivedGroups || [],
        selectedGroupId: state.selectedGroupId,
        selectedTaskId: state.selectedTaskId,
        selectedNodeId: state.selectedNodeId,
        view: state.view
      }));
    } catch (error) {
      /* 本地存储不可用时，页面仍可在此次打开期间正常演示。 */
    }
  }

  const seedState = () => ({
    groups: createSeedGroups(),
    archivedGroups: [],
    selectedGroupId: 'growth',
    selectedTaskId: 'onboarding',
    selectedNodeId: 'n-align',
    view: 'chart'
  });
  const loaded = shareConfig.enabled ? loadSharedUiState() : loadState();
  let state = shareConfig.enabled
    ? { ...seedState(), ...(loaded || {}), groups: createSeedGroups(), archivedGroups: [] }
    : (loaded || seedState());
  const ephemeral = {
    hasRevealed: false,
    recentNodeId: null,
    recentTimer: null,
    errorTimer: null,
    toastTimer: null,
    drag: null,
    suppressClick: false,
    inlineEdit: null,
    navMenuTrigger: null,
    groupSummaryEdit: null,
    renameTaskTarget: null
  };
  let lastNarrowMode = isNarrow();
  let stageObserver = null;
  let resizeFrame = 0;

  const appEl = $('.app');
  const rail = $('#rail');
  const shellEl = $('.shell');
  const railScrim = $('#railScrim');
  const menuBtn = $('#menuBtn');
  const railClose = $('#railClose');
  const groupList = $('#groupList');
  const groupTitle = $('#groupTitle');
  const groupPeriod = $('#groupPeriod');
  const groupSummary = $('#groupSummary');
  const groupTotal = $('#groupTotal');
  const crumbGroup = $('#crumbGroup');
  const overview = $('#overview');
  const mapPanel = $('#mapPanel');
  const linearPanel = $('#linearPanel');
  const listPanel = $('#listPanel');
  const detailPanel = $('#detailPanel');
  const toastEl = $('#toast');
  const nodeDialog = $('#nodeDialog');
  const nodeForm = $('#nodeForm');
  const taskDialog = $('#taskDialog');
  const taskForm = $('#taskForm');
  const renameTaskDialog = $('#renameTaskDialog');
  const renameTaskForm = $('#renameTaskForm');
  const groupDialog = $('#groupDialog');
  const groupForm = $('#groupForm');
  const navMenu = $('#navMenu');
  const printReport = $('#printReport');
  const exportPdfBtn = $('#exportPdf');
  const sharedGate = $('#sharedGate');
  const sharedGateCard = $('.shared-gate-card', sharedGate);
  const sharedGateTitle = $('#sharedGateTitle');
  const sharedGateText = $('#sharedGateText');
  const sharedGateNote = $('#sharedGateNote');
  const sharedRetryBtn = $('#sharedRetryBtn');
  const syncStatus = $('#syncStatus');
  const footNotice = $('#footNotice');
  const localOnlyNotice = $('#localOnlyNotice');
  const railDemoTitle = $('.rail-demo strong');
  const railDemoText = $('.rail-demo span');
  const resetDemoBtn = $('#resetDemo');
  const skipLink = $('.skip-link');

  function getGroup() {
    return state.groups.find((group) => group.id === state.selectedGroupId) || state.groups[0];
  }
  function getTask(group = getGroup()) {
    return group && (group.tasks.find((task) => task.id === state.selectedTaskId) || group.tasks[0] || null);
  }
  function getNode(task = getTask()) {
    return task && (task.nodes.find((node) => node.id === state.selectedNodeId) || task.nodes[0] || null);
  }
  function findNode(taskId, nodeId) {
    for (const group of state.groups) {
      const task = group.tasks.find((item) => item.id === taskId);
      if (!task) continue;
      const node = task.nodes.find((item) => item.id === nodeId);
      if (node) return { group, task, node };
    }
    return null;
  }
  function taskStats(task) {
    const counts = { done: 0, doing: 0, blocked: 0, todo: 0 };
    for (const node of task.nodes || []) counts[node.status] = (counts[node.status] || 0) + 1;
    const total = (task.nodes || []).length;
    return { counts, total, pct: total ? Math.round((counts.done / total) * 100) : 0 };
  }
  function groupStats(group) {
    const counts = { done: 0, doing: 0, blocked: 0, todo: 0 };
    let total = 0;
    for (const task of group.tasks || []) {
      for (const node of task.nodes || []) {
        counts[node.status] = (counts[node.status] || 0) + 1;
        total += 1;
      }
    }
    return { counts, total, pct: total ? Math.round((counts.done / total) * 100) : 0 };
  }
  function touchGroup(group) {
    if (group) group.updated = '刚刚';
  }

  /* ---------- Star marks ---------- */
  function starMark(status, tone = 'night') {
    const p = STAR_PALETTES[tone] || STAR_PALETTES.night;
    let inner = '';
    if (status === 'done') {
      inner = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="${p.doneFill}"/><path d="m7.4 12.3 3 3 6-6.3" fill="none" stroke="${p.doneInk}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    } else if (status === 'doing') {
      inner = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="${p.doingFill}"/><path d="M9.8 7.5 16.6 12l-6.8 4.5Z" fill="${p.doingCore}" stroke="${p.doingCore}" stroke-width="1.1" stroke-linejoin="round"/></svg>`;
    } else if (status === 'blocked') {
      inner = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="${p.blockedFill}"/><path d="M12 6.6v6.8" fill="none" stroke="${p.blockedGlyph}" stroke-width="2.35" stroke-linecap="round"/><circle cx="12" cy="16.9" r="1.4" fill="${p.blockedGlyph}"/></svg>`;
    } else {
      inner = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="${p.todoFill}"/><circle cx="12" cy="12" r="2.6" fill="${p.todoCore}"/></svg>`;
    }
    return `<span class="star-mark status-${status} tone-${tone}" aria-hidden="true">${inner}</span>`;
  }

  function statusBadge(status) {
    return `<span class="status-badge status-${status}">${starMark(status, 'paper')}<span>${STATUS[status].label}</span></span>`;
  }

  /* ---------- Toast ---------- */
  function showToast(message, duration = 3000) {
    if (ephemeral.toastTimer) window.clearTimeout(ephemeral.toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    ephemeral.toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, duration);
  }

  /* ---------- Group / topbar / overview ---------- */
  function taskIsComplete(task) {
    return Boolean(task && task.nodes.length && task.nodes.every((node) => node.status === 'done'));
  }

  function groupIsComplete(group) {
    return Boolean(group && group.tasks.length && group.tasks.every((task) => taskIsComplete(task)));
  }

  function checkIconMarkup(extraClass = '') {
    return `<span class="task-check ${extraClass}" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><use href="#i-check"></use></svg></span>`;
  }

  function renderGroupList() {
    groupTotal.textContent = `${state.groups.length} 组`;
    const activeGroups = state.groups.map((group) => {
      const selected = group.id === state.selectedGroupId;
      const tasks = group.tasks.map((task) => {
        const activeTask = selected && task.id === state.selectedTaskId;
        const complete = taskIsComplete(task);
        const label = `${task.name}${complete ? '，已完成' : ''}`;
        return `<div class="nav-task-row ${activeTask ? 'is-active' : ''} ${complete ? 'is-complete' : ''}">
          <button type="button" class="nav-task" data-nav-task-id="${esc(task.id)}" data-nav-group-id="${esc(group.id)}" ${activeTask ? 'aria-current="page"' : ''} aria-label="${esc(label)}">
            ${complete ? checkIconMarkup() : ''}<span class="nav-task-name">${esc(task.name)}</span>
          </button>
          <button type="button" class="nav-more-btn" data-nav-menu-trigger="task" data-menu-group-id="${esc(group.id)}" data-menu-task-id="${esc(task.id)}" aria-haspopup="true" aria-expanded="false" aria-controls="navMenu" aria-label="任务操作：${esc(task.name)}">
            <svg class="icon" aria-hidden="true"><use href="#i-more"></use></svg>
          </button>
        </div>`;
      }).join('');
      const emptyText = group.archivedTasks && group.archivedTasks.length ? '还没有进行中的任务' : '还没有任务';
      return `
        <section class="nav-group ${selected ? 'is-active' : ''}" aria-label="${esc(group.name)}">
        <div class="nav-group-row">
          <button type="button" class="group-item" data-group-id="${esc(group.id)}" ${selected ? 'aria-current="true"' : ''} aria-label="${esc(group.name)}，${group.tasks.length} 项任务${groupIsComplete(group) ? '，全部完成' : ''}">
            <span class="group-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-star4"></use></svg></span>
            <span class="group-name">${esc(group.name)}</span>
            <span class="group-chevron" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </button>
          <button type="button" class="nav-more-btn" data-nav-menu-trigger="group" data-menu-group-id="${esc(group.id)}" aria-haspopup="true" aria-expanded="false" aria-controls="navMenu" aria-label="分组操作：${esc(group.name)}">
            <svg class="icon" aria-hidden="true"><use href="#i-more"></use></svg>
          </button>
        </div>
        <div class="nav-tasks">${tasks || `<p class="nav-empty">${emptyText}</p>`}</div>
        </section>`;
    }).join('');

    const archivedGroups = [...(state.archivedGroups || [])].reverse();
    const archivedTasks = [];
    state.groups.forEach((group) => {
      [...(group.archivedTasks || [])].reverse().forEach((task) => archivedTasks.push({ group, task }));
    });
    const archiveCount = archivedGroups.length + archivedTasks.length;
    if (!archiveCount) {
      groupList.innerHTML = activeGroups;
      return;
    }

    const archivedGroupRows = archivedGroups.map((group) => {
      const nodeTotal = group.tasks.reduce((sum, task) => sum + task.nodes.length, 0);
      const archivedExtra = group.archivedTasks.length ? ` · 含 ${group.archivedTasks.length} 项已归档任务` : '';
      return `<div class="archive-row">
        <span class="archive-copy">
          <span class="archive-name">${esc(group.name)}</span>
          <span class="archive-meta">${group.tasks.length} 项任务 · ${nodeTotal} 个节点${archivedExtra}</span>
        </span>
        <button type="button" class="archive-action" data-archive-action="restore-group" data-archive-group-id="${esc(group.id)}" aria-label="恢复分组：${esc(group.name)}">恢复</button>
        <button type="button" class="archive-action archive-action-danger" data-archive-action="delete-archived-group" data-archive-group-id="${esc(group.id)}" aria-label="永久删除分组：${esc(group.name)}">删除</button>
      </div>`;
    }).join('');

    const archivedTaskRows = archivedTasks.map(({ group, task }) => `
      <div class="archive-row">
        <span class="archive-copy">
          <span class="archive-name">${checkIconMarkup('task-check-archived')}<span class="archive-name-text">${esc(task.name)}</span></span>
          <span class="archive-meta">任务 · 来自「${esc(group.name)}」</span>
        </span>
        <button type="button" class="archive-action" data-archive-action="restore-task" data-archive-group-id="${esc(group.id)}" data-archive-task-id="${esc(task.id)}" aria-label="恢复任务：${esc(task.name)}">恢复</button>
        <button type="button" class="archive-action archive-action-danger" data-archive-action="delete-archived-task" data-archive-group-id="${esc(group.id)}" data-archive-task-id="${esc(task.id)}" aria-label="永久删除任务：${esc(task.name)}">删除</button>
      </div>`).join('');

    groupList.innerHTML = `${activeGroups}
      <section class="nav-archive" aria-label="已归档">
        <div class="nav-archive-head"><h2>已归档</h2><span>${archiveCount} 项</span></div>
        ${archivedGroupRows}${archivedTaskRows}
      </section>`;
  }

  function renderOverview(group) {
    const stats = groupStats(group);
    const segments = stats.total
      ? STATUS_ORDER.filter((status) => stats.counts[status] > 0).map((status) =>
          `<span class="progress-seg is-${status}" style="flex:${stats.counts[status]} 1 0"></span>`).join('')
      : '<span class="progress-empty"></span>';
    const aria = `整体进度 ${stats.pct}%，已完成 ${stats.counts.done}，进行中 ${stats.counts.doing}，需关注 ${stats.counts.blocked}，待开始 ${stats.counts.todo}`;
    overview.innerHTML = `
      <div class="progress-block">
        <div class="progress-meta">
          <span class="progress-title">整体进度</span>
          <span class="sample-tag">示例数据 · Sample</span>
          <span class="progress-fraction">已完成 ${stats.counts.done} / ${stats.total} 个节点</span>
          <span class="progress-updated">更新于 ${esc(group.updated || '刚刚')}</span>
        </div>
        <div class="progress-row">
          <strong class="progress-pct">${stats.pct}%</strong>
          <div class="progress-track" role="img" aria-label="${esc(aria)}">${segments}</div>
        </div>
      </div>
      <div class="overview-counts" aria-label="各状态节点数">
        ${STATUS_ORDER.map((status) => `
          <div class="count status-${status} ${status === 'blocked' && stats.counts[status] > 0 ? 'is-attention' : ''}">
            ${starMark(status, 'paper')}
            <strong>${stats.counts[status]}</strong>
            <span class="count-label">${STATUS[status].label}</span>
          </div>`).join('')}
      </div>`;
  }

  function renderTopMeta(group) {
    if (ephemeral.groupSummaryEdit && document.activeElement !== groupSummary) ephemeral.groupSummaryEdit = null;
    groupTitle.textContent = group.name;
    groupPeriod.textContent = group.period || '';
    groupPeriod.hidden = !group.period;
    groupSummary.value = group.summary || '';
    groupSummary.hidden = false;
    autoGrowGroupSummary();
    crumbGroup.textContent = group.name;
    document.title = `${group.name} · 星图工作看板`;
  }

  function autoGrowGroupSummary() {
    if (!groupSummary) return;
    groupSummary.style.height = 'auto';
    groupSummary.style.height = `${Math.max(24, groupSummary.scrollHeight + 2)}px`;
  }

  function commitGroupSummary() {
    const edit = ephemeral.groupSummaryEdit;
    if (!edit) return;
    const group = state.groups.find((item) => item.id === edit.groupId);
    if (!group) {
      ephemeral.groupSummaryEdit = null;
      return;
    }
    const value = groupSummary.value.trim();
    groupSummary.value = value;
    if (value !== edit.value) {
      group.summary = value;
      touchGroup(group);
      saveState();
      renderOverview(group);
      showToast('分组说明已保存');
    }
    autoGrowGroupSummary();
    if (document.activeElement === groupSummary) {
      ephemeral.groupSummaryEdit = { groupId: group.id, value, dirty: false };
    } else {
      ephemeral.groupSummaryEdit = null;
    }
  }

  function renderSwitches() {
    $$('.view-btn').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.view === state.view));
    });
    document.body.dataset.view = state.view;
  }

  /* ---------- Sky & map ---------- */
  function seededRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6D2B79F5;
      let t = value;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function skyMarkup() {
    const random = seededRandom(20261221);
    let dots = '';
    for (let index = 0; index < 54; index += 1) {
      const x = (10 + random() * 900).toFixed(1);
      const y = (26 + random() * 470).toFixed(1);
      const radius = (0.65 + random() * 1.05).toFixed(2);
      const opacity = (0.18 + random() * 0.38).toFixed(2);
      dots += `<circle cx="${x}" cy="${y}" r="${radius}" fill="#ffffff" opacity="${opacity}"/>`;
    }
    return `
      <svg class="chart-sky" viewBox="0 0 920 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="#ffffff" stroke-opacity=".07" stroke-width="1">
          <path d="M-50 92 C210 42 610 34 970 84"/>
          <path d="M-40 442 C270 386 640 398 970 446"/>
          <path d="M160 -20 C118 160 138 350 204 550"/>
          <path d="M750 -20 C714 166 734 356 786 550"/>
        </g>
        <g fill="none" stroke="#ffffff" stroke-opacity=".085" stroke-width="1">
          <circle cx="905" cy="-92" r="262"/>
          <circle cx="905" cy="-92" r="396"/>
          <circle cx="905" cy="-92" r="548"/>
        </g>
        <g>${dots}</g>
        <g fill="none" stroke="#ffffff" stroke-opacity=".24" stroke-width="1">
          <path d="M38 258h12M44 252v12"/>
          <path d="M878 318h12M884 312v12"/>
        </g>
      </svg>`;
  }

  function mobileHeightFor(task) {
    return 130 + Math.max(0, task.nodes.length - 1) * 82;
  }

  function taskRenameButton(groupId, taskId, taskName) {
    return `<button type="button" class="task-rename-btn" data-rename-task data-rename-group-id="${esc(groupId)}" data-rename-task-id="${esc(taskId)}" aria-label="重命名任务：${esc(taskName)}" title="重命名任务">
      <svg class="icon" aria-hidden="true"><use href="#i-edit"></use></svg>
    </button>`;
  }

  function nodePositionStyle(task, node, index) {
    if (isNarrow()) {
      if (node.pos && Array.isArray(node.pos.m) && node.pos.m.length === 2) {
        return `left:${(clamp(node.pos.m[0], 0, 1) * 100).toFixed(3)}%;top:${(clamp(node.pos.m[1], 0, 1) * 100).toFixed(3)}%`;
      }
      const height = mobileHeightFor(task);
      const x = index % 2 === 0 ? 82 : 278;
      const y = 74 + index * 82;
      return `left:${((x / 360) * 100).toFixed(3)}%;top:${((y / height) * 100).toFixed(3)}%`;
    }
    const position = node.pos && node.pos.w ? node.pos.w : [110, 250];
    return `left:${((position[0] / 920) * 100).toFixed(3)}%;top:${((position[1] / 520) * 100).toFixed(3)}%`;
  }

  function renderMap(group, task) {
    if (stageObserver) {
      stageObserver.disconnect();
      stageObserver = null;
    }
    if (!task) {
      mapPanel.innerHTML = `<div class="list-empty"><strong>这个分组还没有任务</strong><p>点击左侧导航栏的「新建任务」，创建这个分组的第一组星群。</p></div>`;
      return;
    }
    if (!task.nodes.length) {
      mapPanel.innerHTML = `
        <div class="map-head">
          <div class="map-task-head">
            <h2 class="map-task-name" title="${esc(task.name)}">${esc(task.name)}</h2>
            <span class="map-task-count">已完成 0 / 0</span>
          </div>
          ${taskRenameButton(group.id, task.id, task.name)}
          <button type="button" class="new-node-btn" data-open-new-node>
            <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>新建节点
          </button>
        </div>
        <div class="list-empty"><strong>这个任务还没有节点</strong><p>点击右上角「新建节点」添加第一步，或在左侧任务行的「⋯」里删除这项任务。</p></div>`;
      return;
    }
    const reveal = !ephemeral.hasRevealed;
    const stats = taskStats(task);
    const nodesMarkup = task.nodes.map((node, index) => {
      const selected = node.id === state.selectedNodeId;
      const recent = node.id === ephemeral.recentNodeId;
      const aria = `${node.name}，${STATUS[node.status].label}，计划 ${formatDate(node.due)}，可拖动调整位置`;
      return `<button type="button" class="map-node status-${node.status} ${selected ? 'is-selected' : ''} ${recent ? 'just-changed' : ''}" data-node-id="${esc(node.id)}" data-draggable="true" style="${nodePositionStyle(task, node, index)}" aria-pressed="${selected}" aria-label="${esc(aria)}">
        ${starMark(node.status, 'night')}
        <span class="node-text">
          <span class="node-title" title="${esc(node.name)}">${esc(node.name)}</span>
          <span class="node-meta">${formatDate(node.due)}${recent ? ' · 刚刚更新' : ''}</span>
        </span>
      </button>`;
    }).join('');
    const edgeCount = task.nodes.reduce((sum, node) => sum + (node.deps ? node.deps.length : 0), 0);
    const height = mobileHeightFor(task);
    mapPanel.innerHTML = `
      <div class="map-head">
        <div class="map-task-head">
          <h2 class="map-task-name" title="${esc(task.name)}">${esc(task.name)}</h2>
          <span class="map-task-count">已完成 ${stats.counts.done} / ${stats.total}</span>
        </div>
        ${taskRenameButton(group.id, task.id, task.name)}
        ${group.tasks.length ? `<button type="button" class="new-node-btn" data-open-new-node>
          <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>新建节点
        </button>` : ''}
      </div>
      <div class="chart-zone">
        <div class="chart-stage ${reveal ? 'is-revealing' : ''}" id="chartStage" style="--mobile-height:${height}px" role="group" aria-label="${esc(task.name)}的节点依赖图">
          ${skyMarkup()}
          <span class="plate-label" aria-hidden="true">工作星群 · ${shared ? 'Work map' : 'Sample data'}</span>
          <span class="plate-label plate-stats" aria-hidden="true">${task.nodes.length} 个节点 / ${edgeCount} 条依赖</span>
          <svg class="chart-edges" id="edgeLayer" aria-hidden="true"></svg>
          ${nodesMarkup}
        </div>
        <div class="chart-legend">
          <div class="legend-items" aria-label="节点状态图例">
            ${STATUS_ORDER.map((status) => `<span class="legend-item status-${status}">${starMark(status, 'night')}${STATUS[status].label}</span>`).join('')}
          </div>
          <span class="legend-hint">${isReadOnlyView() ? '只读查看 · 点击节点查看进展' : '拖动节点调整位置 · 点击查看进展'}</span>
        </div>
      </div>`;
    ephemeral.hasRevealed = true;
    const stage = $('#chartStage');
    if (stage && 'ResizeObserver' in window) {
      stageObserver = new ResizeObserver(() => scheduleEdges());
      stageObserver.observe(stage);
    }
    if (reveal) {
      window.setTimeout(() => {
        const currentStage = $('#chartStage');
        if (currentStage) currentStage.classList.remove('is-revealing');
      }, 1100);
    }
    scheduleEdges();
  }

  function renderLinear(task) {
    if (!task || !task.nodes.length) {
      linearPanel.hidden = true;
      linearPanel.innerHTML = '';
      return;
    }
    const stats = taskStats(task);
    const steps = task.nodes.map((node) => {
      const selected = node.id === state.selectedNodeId;
      const createdLabel = formatCompactStamp(node.createdAt || node.statusChangedAt);
      const changedLabel = formatCompactStamp(node.statusChangedAt || node.createdAt);
      const aria = `${node.name}，${STATUS[node.status].label}，创建于 ${formatStamp(node.createdAt)}，状态更新于 ${formatStamp(node.statusChangedAt)}`;
      return `<li class="linear-step status-${node.status} ${selected ? 'is-selected' : ''}">
        <button type="button" class="linear-node" data-linear-node="${esc(node.id)}" aria-pressed="${selected}" aria-label="${esc(aria)}">
          <span class="linear-label" title="${esc(node.name)}">${esc(node.name)}</span>
          <span class="linear-created">创建 ${esc(createdLabel)}</span>
          <span class="linear-marker">${starMark(node.status, 'paper')}</span>
          <span class="linear-status-time">更改 ${esc(changedLabel)}</span>
        </button>
      </li>`;
    }).join('');
    linearPanel.innerHTML = `
      <div class="linear-head">
        <h2>线性进度</h2>
        <div class="linear-head-meta">
          <span>已完成 ${stats.counts.done} / ${stats.total}</span>
          <div class="linear-nav" hidden aria-label="线性进度左右滚动">
            <button type="button" class="linear-nav-btn" data-linear-scroll="prev" aria-label="查看左侧节点">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button type="button" class="linear-nav-btn" data-linear-scroll="next" aria-label="查看右侧节点">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
      <div class="linear-scroll">
        <ol class="linear-track ${task.nodes.length === 1 ? 'is-single' : ''}" style="--steps:${task.nodes.length}">${steps}</ol>
      </div>`;
    linearPanel.hidden = false;
    const scroller = $('.linear-scroll', linearPanel);
    if (scroller) scroller.addEventListener('scroll', updateLinearScrollUi, { passive: true });
    requestAnimationFrame(() => {
      centerLinearSelection();
      updateLinearScrollUi();
    });
  }

  function updateLinearScrollUi() {
    const scroll = $('.linear-scroll', linearPanel);
    const nav = $('.linear-nav', linearPanel);
    if (!scroll || !nav) return;
    const max = scroll.scrollWidth - scroll.clientWidth;
    const overflow = max > 4;
    nav.hidden = !overflow;
    if (!overflow) return;
    const prev = $('[data-linear-scroll="prev"]', nav);
    const next = $('[data-linear-scroll="next"]', nav);
    if (prev) prev.disabled = scroll.scrollLeft <= 2;
    if (next) next.disabled = scroll.scrollLeft >= max - 2;
  }

  function centerLinearSelection() {
    const scroll = $('.linear-scroll', linearPanel);
    const selected = $('.linear-step.is-selected', linearPanel);
    if (!scroll || !selected) return;
    const max = scroll.scrollWidth - scroll.clientWidth;
    if (max <= 0) return;
    const scrollRect = scroll.getBoundingClientRect();
    const stepRect = selected.getBoundingClientRect();
    const target = scroll.scrollLeft + (stepRect.left + stepRect.width / 2) - (scrollRect.left + scrollRect.width / 2);
    scroll.scrollLeft = clamp(target, 0, max);
    updateLinearScrollUi();
  }

  function rayDistanceToRect(halfWidth, halfHeight, ux, uy) {
    const tx = Math.abs(ux) > 0.0001 ? halfWidth / Math.abs(ux) : Infinity;
    const ty = Math.abs(uy) > 0.0001 ? halfHeight / Math.abs(uy) : Infinity;
    return Math.min(tx, ty);
  }

  function drawEdges() {
    if (state.view !== 'chart') return;
    const stage = $('#chartStage');
    const layer = $('#edgeLayer');
    if (!stage || !layer) return;
    const task = getTask();
    if (!task) return;
    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width < 2 || stageRect.height < 2) return;
    layer.setAttribute('viewBox', `0 0 ${stageRect.width.toFixed(1)} ${stageRect.height.toFixed(1)}`);
    const centers = new Map();
    $$('.map-node', stage).forEach((button) => {
      const rect = button.getBoundingClientRect();
      centers.set(button.dataset.nodeId, {
        x: rect.left + rect.width / 2 - stageRect.left,
        y: rect.top + rect.height / 2 - stageRect.top,
        halfWidth: rect.width / 2,
        halfHeight: rect.height / 2
      });
    });
    let markup = '';
    for (const target of task.nodes) {
      for (const sourceId of target.deps || []) {
        const source = centers.get(sourceId);
        const dest = centers.get(target.id);
        if (!source || !dest) continue;
        const dx = dest.x - source.x;
        const dy = dest.y - source.y;
        const length = Math.hypot(dx, dy);
        if (length < 8) continue;
        const ux = dx / length;
        const uy = dy / length;
        const startTrim = rayDistanceToRect(source.halfWidth, source.halfHeight, ux, uy) + 4;
        const endTrim = rayDistanceToRect(dest.halfWidth, dest.halfHeight, ux, uy) + 6;
        if (length <= startTrim + endTrim + 5) continue;
        const x1 = source.x + ux * startTrim;
        const y1 = source.y + uy * startTrim;
        const x2 = dest.x - ux * endTrim;
        const y2 = dest.y - uy * endTrim;
        const ex = x2 - x1;
        const ey = y2 - y1;
        let cp1x, cp1y, cp2x, cp2y;
        if (Math.abs(ex) >= 24) {
          const pull = ex * 0.46;
          cp1x = x1 + pull; cp1y = y1;
          cp2x = x2 - pull; cp2y = y2;
        } else {
          const pull = ey * 0.46;
          cp1x = x1; cp1y = y1 + pull;
          cp2x = x2; cp2y = y2 - pull;
        }
        let tx = x2 - cp2x;
        let ty = y2 - cp2y;
        const tangentLength = Math.hypot(tx, ty) || 1;
        tx /= tangentLength;
        ty /= tangentLength;
        const baseX = x2 - tx * 7;
        const baseY = y2 - ty * 7;
        const perpX = -ty * 3.8;
        const perpY = tx * 3.8;
        const arrow = `${(x2 + tx).toFixed(1)},${(y2 + ty).toFixed(1)} ${(baseX + perpX).toFixed(1)},${(baseY + perpY).toFixed(1)} ${(baseX - perpX).toFixed(1)},${(baseY - perpY).toFixed(1)}`;
        const path = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${cp1x.toFixed(1)} ${cp1y.toFixed(1)} ${cp2x.toFixed(1)} ${cp2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        const selected = state.selectedNodeId;
        let edgeClass;
        if (selected && (selected === sourceId || selected === target.id)) edgeClass = 'edge-active';
        else if (target.status === 'blocked') edgeClass = 'edge-blocked';
        else if (target.status === 'todo') edgeClass = 'edge-todo';
        else if (target.status === 'doing') edgeClass = 'edge-doing';
        else edgeClass = 'edge-done';
        const flow = selected === sourceId ? ' edge-flow' : '';
        markup += `<path class="edge ${edgeClass}${flow}" d="${path}"/><polygon class="edge-arrow ${edgeClass}" points="${arrow}"/>`;
      }
    }
    layer.innerHTML = markup;
  }

  let edgeFrame = 0;
  function scheduleEdges() {
    if (edgeFrame) return;
    edgeFrame = requestAnimationFrame(() => {
      edgeFrame = 0;
      drawEdges();
    });
  }

  /* ---------- List view ---------- */
  function renderList(group) {
    const total = groupStats(group).total;
    let content = '';
    let mobileContent = '';
    if (!group.tasks.length) {
      content = `<div class="list-empty"><strong>还没有任务</strong><p>点击左侧导航栏的「新建任务」，创建这个分组的第一组星群。</p></div>`;
    } else {
      const bodies = group.tasks.map((task) => {
        const stats = taskStats(task);
        const rows = task.nodes.map((node) => {
          const selected = node.id === state.selectedNodeId;
          return `<tr class="node-row ${selected ? 'is-selected' : ''}">
            <td><button type="button" class="node-link" data-list-node="${esc(node.id)}" data-list-task="${task.id}" aria-pressed="${selected}">${starMark(node.status, 'paper')}<span>${esc(node.name)}</span></button></td>
            <td>${statusBadge(node.status)}</td>
            <td>${esc(node.owner)}</td>
            <td>${formatDate(node.due)}</td>
          </tr>`;
        }).join('');
        const emptyRow = rows ? '' : '<tr><td class="list-task-empty" colspan="4">这个任务还没有节点，点击右上角「新建节点」。</td></tr>';
        return `<tbody>
          <tr class="task-group-row"><th colspan="4">
            <div class="task-group-title">${esc(task.name)}<span class="task-group-meta">已完成 ${stats.counts.done} / ${stats.total} 个节点 · ${stats.pct}%</span></div>
          </th></tr>
          ${rows || emptyRow}
        </tbody>`;
      }).join('');
      content = `<div class="list-scroll">
        <table class="nodes-table" aria-label="${esc(group.name)}的节点清单">
          <thead><tr><th scope="col">节点</th><th scope="col">状态</th><th scope="col">负责人</th><th scope="col">计划日期</th></tr></thead>
          ${bodies}
        </table>
      </div>`;
      mobileContent = `<div class="mobile-node-list">${group.tasks.map((task) => {
        const stats = taskStats(task);
        const rows = task.nodes.map((node) => {
          const selected = node.id === state.selectedNodeId;
          return `<li class="ml-node ${selected ? 'is-selected' : ''}">
            <button type="button" class="ml-node-btn" data-list-node="${esc(node.id)}" data-list-task="${task.id}" aria-pressed="${selected}">
              ${starMark(node.status, 'paper')}
              <span class="ml-copy">
                <span class="ml-title">${esc(node.name)}</span>
                <span class="ml-meta">${esc(node.owner)} · ${formatDate(node.due)}</span>
              </span>
              ${statusBadge(node.status)}
            </button>
          </li>`;
        }).join('');
        return `<section class="ml-task" aria-label="${esc(task.name)}">
          <h3 class="ml-task-title">${esc(task.name)}<span>已完成 ${stats.counts.done} / ${stats.total} 个节点 · ${stats.pct}%</span></h3>
          ${rows ? `<ul class="ml-node-list">${rows}</ul>` : '<p class="ml-empty">这个任务还没有节点。</p>'}
        </section>`;
      }).join('')}</div>`;
    }
    listPanel.innerHTML = `
      <div class="list-head">
        <div>
          <h2>节点清单</h2>
          <p class="list-sub">共 ${total} 个节点 · ${isReadOnlyView() ? '只读查看，点击任意节点在右侧查看详情' : '按任务排列，点击任意节点在右侧直接编辑'}</p>
        </div>
        <button type="button" class="new-node-btn" data-open-new-node>
          <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>新建节点
        </button>
      </div>
      ${content}
      ${mobileContent}`;
  }

  /* ---------- Detail panel ---------- */
  function renderDetail(group, task, node) {
    if (!task || !node) {
      const emptyTask = Boolean(task && task.nodes.length === 0);
      const heading = emptyTask ? '还没有节点' : (task ? '选择一个节点' : '还没有节点');
      const copy = isReadOnlyView()
        ? (emptyTask ? '这个任务还没有节点。' : (task ? '在星图、线性进度或清单里点选任意节点，右侧会显示它的信息。' : '这个分组还没有任务。'))
        : (emptyTask
          ? '点击星图或清单右上角的「新建节点」添加第一步，或在左侧任务「⋯」里删除这项任务。'
          : (task ? '在星图、线性进度或清单里点选任意节点，右侧会显示并可以直接编辑它的信息。' : '点击左侧导航栏的「新建任务」，创建这项分组的第一组节点。'));
      detailPanel.innerHTML = `<div class="detail-empty"><h2>${heading}</h2><p>${copy}</p></div>`;
      return;
    }
    const hasAttention = node.status === 'blocked' && (node.waiting || node.impact);
    const showNext = node.status !== 'done' && node.next;
    const statusButtons = STATUS_EDITOR_ORDER.map((status) => {
      const active = node.status === status;
      return `<button type="button" class="status-option" data-set-status="${status}" aria-pressed="${active}">${starMark(status, active ? 'night' : 'paper')}<span>${STATUS[status].label}</span></button>`;
    }).join('');

    detailPanel.innerHTML = `
      <h2 class="sr-only">节点详情</h2>
      <div class="detail-top">
        <span class="detail-task"><svg class="icon" aria-hidden="true"><use href="#i-star4"></use></svg><span>${esc(task.name)}</span></span>
        <span class="status-updated" title="节点状态最近一次更改的时间">状态更新于 ${esc(formatStamp(node.statusChangedAt))}</span>
      </div>
      <input class="detail-title-input" id="detailTitle" data-node-field="name" type="text" maxlength="28" value="${esc(node.name)}" aria-label="节点名称" autocomplete="off" spellcheck="false">
      <div class="detail-remark">
        <label class="detail-remark-label" for="nodeDescInput">备注</label>
        <textarea class="detail-desc-input" id="nodeDescInput" data-node-field="desc" rows="1" maxlength="220" placeholder="填写这个节点的备注…" aria-label="备注">${esc(node.desc || '')}</textarea>
      </div>
      <div class="status-options" role="group" aria-label="更改节点状态">${statusButtons}</div>
      ${hasAttention ? `<div class="attention-box">${starMark('blocked', 'paper')}<p><strong>在等</strong>${esc(node.waiting)}<br><strong>影响</strong>${esc(node.impact)}</p></div>` : ''}
      ${showNext ? `<div class="next-step"><svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg><p><span class="next-label">下一步</span>${esc(node.next)}</p></div>` : ''}
      <dl class="detail-meta">
        <div class="meta-item"><dt>负责人</dt><dd><input class="meta-input" data-node-field="owner" type="text" maxlength="24" value="${esc(node.owner)}" aria-label="负责人" autocomplete="off"></dd></div>
        <div class="meta-item"><dt>计划日期</dt><dd><input class="meta-input meta-date" data-node-field="due" type="date" value="${esc(node.due)}" aria-label="计划日期"></dd></div>
      </dl>
      <textarea class="detail-link-input" id="nodeLinkInput" data-node-field="links" rows="2" maxlength="2000" placeholder="可粘贴工作链接或文字…" aria-label="工作链接或文字" spellcheck="false">${esc(node.links || '')}</textarea>
      <span class="sr-only" id="inlineEditState" role="status"></span>
      <div class="detail-footer-actions">
        <button type="button" class="detail-delete-btn" id="deleteNodeBtn" title="删除当前节点">删除节点</button>
      </div>`;
    requestAnimationFrame(() => {
      autoGrowDetailDesc();
      autoGrowDetailLinks();
    });
  }

  /* ---------- Render all ---------- */
  function renderAll(options = {}) {
    const group = getGroup();
    if (!group) return;
    let task = getTask(group);
    if (task && task.id !== state.selectedTaskId) state.selectedTaskId = task.id;
    if (!task) state.selectedTaskId = null;
    let node = getNode(task);
    if (node && node.id !== state.selectedNodeId) state.selectedNodeId = node.id;
    if (!node) state.selectedNodeId = null;

    renderTopMeta(group);
    renderGroupList();
    renderOverview(group);
    renderSwitches();

    if (state.view === 'chart') {
      mapPanel.hidden = false;
      listPanel.hidden = true;
      renderMap(group, task);
      renderLinear(task);
    } else {
      mapPanel.hidden = true;
      linearPanel.hidden = true;
      linearPanel.innerHTML = '';
      listPanel.hidden = false;
      if (stageObserver) {
        stageObserver.disconnect();
        stageObserver = null;
      }
      renderList(group);
    }
    renderDetail(group, task, node);

    if (ephemeral.recentNodeId) scheduleRecentClear();
    if (options.focus) {
      requestAnimationFrame(() => {
        const target = $(options.focus);
        if (target) target.focus({ preventScroll: Boolean(options.preventScroll) });
      });
    }
    scheduleEdges();
    applyReadOnlyUi();
  }

  function scheduleRecentClear() {
    if (ephemeral.recentTimer) window.clearTimeout(ephemeral.recentTimer);
    ephemeral.recentTimer = window.setTimeout(() => {
      const recentId = ephemeral.recentNodeId;
      ephemeral.recentNodeId = null;
      ephemeral.recentTimer = null;
      if (!recentId) return;
      $$('.map-node.just-changed').forEach((element) => {
        if (element.dataset.nodeId !== recentId) return;
        element.classList.remove('just-changed');
        const nodeInfo = findNode(state.selectedTaskId, recentId);
        const meta = $('.node-meta', element);
        if (meta && nodeInfo) meta.textContent = formatDate(nodeInfo.node.due);
      });
    }, 3200);
  }

  function markRecent(nodeId) {
    ephemeral.recentNodeId = nodeId;
    scheduleRecentClear();
  }

  /* ---------- Selection ---------- */
  function selectGroup(groupId) {
    closeNavMenu({ restoreFocus: false });
    const group = state.groups.find((item) => item.id === groupId);
    if (!group) return;
    state.selectedGroupId = group.id;
    const task = group.tasks[0] || null;
    state.selectedTaskId = task ? task.id : null;
    state.selectedNodeId = defaultSelectionForTask(task);
    ephemeral.inlineEdit = null;
    const mobile = isMobileRail();
    if (mobile) closeRail({ restoreFocus: false });
    saveState();
    if (mobile) {
      renderAll();
      menuBtn.focus();
      window.scrollTo(0, 0);
    } else {
      renderAll({ focus: `[data-group-id="${cssEscape(groupId)}"]`, preventScroll: true });
    }
  }

  function selectNavTask(groupId, taskId) {
    closeNavMenu({ restoreFocus: false });
    const group = state.groups.find((item) => item.id === groupId);
    if (!group) return;
    const task = group.tasks.find((item) => item.id === taskId);
    if (!task) return;
    state.selectedGroupId = group.id;
    state.selectedTaskId = task.id;
    state.selectedNodeId = defaultSelectionForTask(task);
    ephemeral.inlineEdit = null;
    const mobile = isMobileRail();
    if (mobile) closeRail({ restoreFocus: false });
    saveState();
    if (mobile) {
      renderAll();
      menuBtn.focus();
      window.scrollTo(0, 0);
    } else {
      renderAll({ focus: `[data-nav-task-id="${cssEscape(taskId)}"]`, preventScroll: true });
    }
  }

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === 'function') return window.CSS.escape(value);
    return String(value).replace(/["\\]/g, '\\$&');
  }

  function selectNode(nodeId, taskId = null, source = 'map') {
    closeNavMenu({ restoreFocus: false });
    const group = getGroup();
    let task = getTask(group);
    if (taskId) {
      const found = group.tasks.find((item) => item.id === taskId);
      if (found) task = found;
    }
    if (!task) return;
    const node = task.nodes.find((item) => item.id === nodeId);
    if (!node) return;
    state.selectedTaskId = task.id;
    state.selectedNodeId = node.id;
    ephemeral.inlineEdit = null;
    saveState();
    const stacked = window.matchMedia('(max-width: 1160px)').matches;
    renderAll();
    requestAnimationFrame(() => {
      if (stacked) {
        detailPanel.focus({ preventScroll: true });
        detailPanel.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      } else {
        const selector = source === 'list'
          ? `[data-list-node="${cssEscape(nodeId)}"]`
          : source === 'linear'
            ? `[data-linear-node="${cssEscape(nodeId)}"]`
            : `[data-node-id="${cssEscape(nodeId)}"]`;
        const target = $(selector);
        if (target) target.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- Archive, delete, and navigation action menus ---------- */
  function closeNavMenu({ restoreFocus = true } = {}) {
    const trigger = ephemeral.navMenuTrigger;
    ephemeral.navMenuTrigger = null;
    if (navMenu.hidden) return;
    navMenu.hidden = true;
    navMenu.innerHTML = '';
    navMenu.style.visibility = '';
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus && trigger.isConnected) trigger.focus({ preventScroll: true });
    }
  }

  function navMenuButton({ action = '', label, hint = '', disabled = false, danger = false, groupId, taskId = '' }) {
    return `<button type="button" class="nav-menu-item${danger ? ' is-danger' : ''}" ${action ? `data-menu-action="${action}"` : ''} data-menu-group-id="${esc(groupId)}"${taskId ? ` data-menu-task-id="${esc(taskId)}"` : ''} ${disabled ? 'disabled' : ''}>
      <span>${esc(label)}</span>${hint ? `<small>${esc(hint)}</small>` : ''}
    </button>`;
  }

  function openNavMenu(trigger) {
    const type = trigger.dataset.navMenuTrigger;
    const groupId = trigger.dataset.menuGroupId;
    const taskId = trigger.dataset.menuTaskId || '';
    const group = state.groups.find((item) => item.id === groupId);
    if (!group) return;
    let html = '';
    if (type === 'task') {
      const task = group.tasks.find((item) => item.id === taskId);
      if (!task) return;
      const complete = taskIsComplete(task);
      html = `
        <div class="nav-menu-head">任务<strong>${esc(task.name)}</strong></div>
        ${navMenuButton({ action: 'rename-task', label: '重命名任务', hint: '只改名称，节点与进度不变', groupId, taskId })}
        ${navMenuButton({ action: 'archive-task', label: '归档任务', hint: complete ? '移入「已归档」，可随时恢复' : '', disabled: !complete, groupId, taskId })}
        ${complete ? '' : '<p class="nav-menu-note">所有节点完成后可归档。删除不受状态限制。</p>'}
        ${navMenuButton({ action: 'delete-task', label: '删除任务', hint: '永久删除，无法恢复', danger: true, groupId, taskId })}`;
    } else if (type === 'group') {
      const complete = groupIsComplete(group);
      const isLast = state.groups.length <= 1;
      const blocked = !complete || isLast;
      html = `
        <div class="nav-menu-head">分组<strong>${esc(group.name)}</strong></div>
        ${navMenuButton({ action: 'archive-group', label: '归档分组', hint: complete ? '移入「已归档」，可随时恢复' : '', disabled: blocked, groupId })}
        ${blocked ? `<p class="nav-menu-note">${isLast ? '至少保留一个进行中的分组。' : '分组内所有任务完成后可归档。'}</p>` : ''}
        ${navMenuButton({ action: 'delete-group', label: '删除分组', hint: '连同任务与节点永久删除', disabled: isLast, danger: true, groupId })}`;
    } else {
      return;
    }

    if (ephemeral.navMenuTrigger && ephemeral.navMenuTrigger !== trigger) {
      ephemeral.navMenuTrigger.setAttribute('aria-expanded', 'false');
    }
    navMenu.innerHTML = html;
    navMenu.hidden = false;
    navMenu.style.visibility = 'hidden';
    navMenu.style.left = '0px';
    navMenu.style.top = '0px';
    const triggerRect = trigger.getBoundingClientRect();
    const menuRect = navMenu.getBoundingClientRect();
    const left = Math.max(8, Math.min(triggerRect.right - menuRect.width, window.innerWidth - menuRect.width - 8));
    let top = triggerRect.bottom + 5;
    if (top + menuRect.height > window.innerHeight - 8) top = triggerRect.top - menuRect.height - 5;
    top = Math.max(8, Math.min(top, window.innerHeight - menuRect.height - 8));
    navMenu.style.left = `${Math.round(left)}px`;
    navMenu.style.top = `${Math.round(top)}px`;
    navMenu.style.visibility = 'visible';
    ephemeral.navMenuTrigger = trigger;
    trigger.setAttribute('aria-expanded', 'true');
    const first = navMenu.querySelector('button:not([disabled])');
    if (first) first.focus({ preventScroll: true });
  }

  function focusCurrentNavSelection() {
    requestAnimationFrame(() => {
      const target = $('.nav-task[aria-current="page"]') || $('.group-item[aria-current="true"]') || $('#newTaskBtn');
      if (target && target.isConnected) target.focus({ preventScroll: true });
    });
  }

  function pickTaskAfterRemoval(group, index) {
    const nextTask = group.tasks[index] || group.tasks[index - 1] || null;
    if (nextTask) {
      state.selectedTaskId = nextTask.id;
      state.selectedNodeId = defaultSelectionForTask(nextTask);
      return;
    }
    const otherGroup = state.groups.find((item) => item.id !== group.id && item.tasks.length);
    if (otherGroup) {
      const firstTask = otherGroup.tasks[0];
      state.selectedGroupId = otherGroup.id;
      state.selectedTaskId = firstTask.id;
      state.selectedNodeId = defaultSelectionForTask(firstTask);
    } else {
      state.selectedTaskId = null;
      state.selectedNodeId = null;
    }
  }

  function pickGroupAfterRemoval(index) {
    const nextGroup = state.groups[index] || state.groups[index - 1] || state.groups[0];
    state.selectedGroupId = nextGroup.id;
    const task = nextGroup.tasks[0] || null;
    state.selectedTaskId = task ? task.id : null;
    state.selectedNodeId = defaultSelectionForTask(task);
  }

  function archiveTask(groupId, taskId) {
    const group = state.groups.find((item) => item.id === groupId);
    const task = group && group.tasks.find((item) => item.id === taskId);
    if (!group || !task || !taskIsComplete(task)) return;
    const index = group.tasks.findIndex((item) => item.id === taskId);
    const wasSelected = state.selectedGroupId === group.id && state.selectedTaskId === taskId;
    group.tasks.splice(index, 1);
    task.archivedAt = nowStamp();
    group.archivedTasks = Array.isArray(group.archivedTasks) ? group.archivedTasks : [];
    group.archivedTasks.push(task);
    touchGroup(group);
    if (wasSelected) pickTaskAfterRemoval(group, index);
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('任务已归档 · 可在左侧「已归档」恢复');
  }

  function archiveGroup(groupId) {
    const index = state.groups.findIndex((item) => item.id === groupId);
    const group = state.groups[index];
    if (!group || !groupIsComplete(group)) return;
    if (state.groups.length <= 1) {
      showToast('至少保留一个进行中的分组');
      return;
    }
    const wasSelected = state.selectedGroupId === groupId;
    state.groups.splice(index, 1);
    group.archivedAt = nowStamp();
    state.archivedGroups = Array.isArray(state.archivedGroups) ? state.archivedGroups : [];
    state.archivedGroups.push(group);
    if (wasSelected) pickGroupAfterRemoval(index);
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('分组已归档 · 可在左侧「已归档」恢复');
  }

  function restoreTask(groupId, taskId) {
    const group = state.groups.find((item) => item.id === groupId);
    if (!group || !Array.isArray(group.archivedTasks)) return;
    const index = group.archivedTasks.findIndex((item) => item.id === taskId);
    if (index < 0) return;
    const [task] = group.archivedTasks.splice(index, 1);
    delete task.archivedAt;
    group.tasks.push(task);
    touchGroup(group);
    state.selectedGroupId = group.id;
    state.selectedTaskId = task.id;
    state.selectedNodeId = defaultSelectionForTask(task);
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('任务已恢复');
  }

  function restoreGroup(groupId) {
    const archived = state.archivedGroups || [];
    const index = archived.findIndex((item) => item.id === groupId);
    if (index < 0) return;
    const [group] = archived.splice(index, 1);
    delete group.archivedAt;
    state.groups.push(group);
    state.selectedGroupId = group.id;
    const task = group.tasks[0] || null;
    state.selectedTaskId = task ? task.id : null;
    state.selectedNodeId = defaultSelectionForTask(task);
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('分组已恢复');
  }

  function deleteTask(groupId, taskId) {
    const group = state.groups.find((item) => item.id === groupId);
    const task = group && group.tasks.find((item) => item.id === taskId);
    if (!group || !task) return;
    const confirmed = window.confirm(`删除任务「${task.name}」？它的 ${task.nodes.length} 个节点会一并删除，无法恢复。`);
    if (!confirmed) return;
    const index = group.tasks.findIndex((item) => item.id === taskId);
    const wasSelected = state.selectedGroupId === group.id && state.selectedTaskId === taskId;
    group.tasks.splice(index, 1);
    touchGroup(group);
    if (wasSelected) pickTaskAfterRemoval(group, index);
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('任务已删除');
  }

  function deleteGroup(groupId) {
    const index = state.groups.findIndex((item) => item.id === groupId);
    const group = state.groups[index];
    if (!group) return;
    if (state.groups.length <= 1) {
      showToast('至少保留一个进行中的分组');
      return;
    }
    const confirmed = window.confirm(`删除分组「${group.name}」？里面的所有任务、已归档任务和节点都会一并删除，无法恢复。`);
    if (!confirmed) return;
    const wasSelected = state.selectedGroupId === groupId;
    state.groups.splice(index, 1);
    if (wasSelected) pickGroupAfterRemoval(index);
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('分组已删除');
  }

  function deleteArchivedTask(groupId, taskId) {
    const group = state.groups.find((item) => item.id === groupId);
    if (!group || !Array.isArray(group.archivedTasks)) return;
    const task = group.archivedTasks.find((item) => item.id === taskId);
    if (!task) return;
    if (!window.confirm(`永久删除已归档任务「${task.name}」？此操作无法恢复。`)) return;
    group.archivedTasks = group.archivedTasks.filter((item) => item.id !== taskId);
    touchGroup(group);
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('已归档任务已永久删除');
  }

  function deleteArchivedGroup(groupId) {
    const archived = state.archivedGroups || [];
    const group = archived.find((item) => item.id === groupId);
    if (!group) return;
    if (!window.confirm(`永久删除已归档分组「${group.name}」？其中的任务与节点会一并删除，无法恢复。`)) return;
    state.archivedGroups = archived.filter((item) => item.id !== groupId);
    saveState();
    renderAll();
    focusCurrentNavSelection();
    showToast('已归档分组已永久删除');
  }

  function handleNavMenuAction(action, groupId, taskId) {
    if (!action) return;
    closeNavMenu({ restoreFocus: false });
    if (action === 'archive-task') archiveTask(groupId, taskId);
    else if (action === 'rename-task') openRenameTaskDialog(groupId, taskId);
    else if (action === 'archive-group') archiveGroup(groupId);
    else if (action === 'restore-task') restoreTask(groupId, taskId);
    else if (action === 'restore-group') restoreGroup(groupId);
    else if (action === 'delete-task') deleteTask(groupId, taskId);
    else if (action === 'delete-group') deleteGroup(groupId);
    else if (action === 'delete-archived-task') deleteArchivedTask(groupId, taskId);
    else if (action === 'delete-archived-group') deleteArchivedGroup(groupId);
  }

  /* ---------- Status + inline editing ---------- */
  function nextForStatus(status) {
    return {
      todo: '确认负责人和开始时间，按计划推进。',
      doing: '推进这一步，完成后在右侧更改状态。',
      blocked: '写清在等谁、影响什么，再更新状态。',
      done: ''
    }[status] || '';
  }
  function setNodeStatus(status) {
    if (!STATUS[status]) return;
    const task = getTask();
    const node = getNode(task);
    if (!task || !node || node.status === status) return;
    node.status = status;
    node.statusChangedAt = nowStamp();
    if (!node.next) node.next = nextForStatus(status);
    touchGroup(getGroup());
    ephemeral.inlineEdit = null;
    markRecent(node.id);
    saveState();
    renderAll({ focus: `[data-set-status="${status}"]`, preventScroll: true });
    showToast(`状态已改为「${STATUS[status].label}」 · 状态更新于 ${formatStamp(node.statusChangedAt)}`, 3800);
  }

  function deleteCurrentNode() {
    const task = getTask();
    const node = getNode(task);
    if (!task || !node) return;
    const isLastNode = task.nodes.length === 1;
    const message = isLastNode
      ? `删除节点「${node.name}」？这是任务「${task.name}」的最后一个节点，删除后任务会变空，无法恢复。`
      : `删除节点「${node.name}」？依赖它的前置关系会一并移除，删除后无法恢复。`;
    if (!window.confirm(message)) return;
    const index = task.nodes.findIndex((item) => item.id === node.id);
    if (index < 0) return;
    task.nodes.splice(index, 1);
    for (const other of task.nodes) {
      if (Array.isArray(other.deps)) other.deps = other.deps.filter((id) => id !== node.id);
    }
    const nextNode = task.nodes[index] || task.nodes[index - 1] || null;
    state.selectedNodeId = nextNode ? nextNode.id : null;
    ephemeral.inlineEdit = null;
    if (ephemeral.recentNodeId === node.id) {
      if (ephemeral.recentTimer) window.clearTimeout(ephemeral.recentTimer);
      ephemeral.recentTimer = null;
      ephemeral.recentNodeId = null;
    }
    touchGroup(getGroup());
    saveState();
    const stacked = window.matchMedia('(max-width: 1160px)').matches;
    if (nextNode) {
      if (stacked) {
        renderAll();
        requestAnimationFrame(() => detailPanel.focus({ preventScroll: true }));
      } else if (state.view === 'list') {
        renderAll({ focus: `[data-list-node="${cssEscape(nextNode.id)}"]`, preventScroll: true });
      } else {
        renderAll({ focus: `[data-node-id="${cssEscape(nextNode.id)}"]`, preventScroll: true });
      }
    } else {
      renderAll();
      requestAnimationFrame(() => {
        if (stacked) {
          detailPanel.focus({ preventScroll: true });
          return;
        }
        const addButton = state.view === 'list'
          ? $('#listPanel [data-open-new-node]')
          : $('#mapPanel [data-open-new-node]');
        if (addButton) addButton.focus({ preventScroll: true });
      });
    }
    showToast('节点已删除');
  }

  function autoGrowDetailDesc() {
    const textarea = $('#nodeDescInput');
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.max(30, textarea.scrollHeight)}px`;
  }

  function autoGrowDetailLinks() {
    const field = $('#nodeLinkInput');
    if (!field) return;
    field.style.height = 'auto';
    const natural = Math.max(60, field.scrollHeight);
    field.style.height = `${Math.min(180, natural)}px`;
    field.style.overflowY = natural > 180 ? 'auto' : 'hidden';
  }

  function updateNodeMirrors(node) {
    if (state.view === 'chart') {
      const mapButton = $(`.map-node[data-node-id="${cssEscape(node.id)}"]`);
      if (mapButton) {
        const titleEl = $('.node-title', mapButton);
        if (titleEl) {
          titleEl.textContent = node.name;
          titleEl.title = node.name;
        }
        const metaEl = $('.node-meta', mapButton);
        if (metaEl) metaEl.textContent = `${formatDate(node.due)}${node.id === ephemeral.recentNodeId ? ' · 刚刚更新' : ''}`;
        mapButton.setAttribute('aria-label', `${node.name}，${STATUS[node.status].label}，计划 ${formatDate(node.due)}，可拖动调整位置`);
      }
      const linearButton = $(`.linear-node[data-linear-node="${cssEscape(node.id)}"]`);
      if (linearButton) {
        const labelEl = $('.linear-label', linearButton);
        if (labelEl) {
          labelEl.textContent = node.name;
          labelEl.title = node.name;
        }
        const aria = `${node.name}，${STATUS[node.status].label}，创建于 ${formatStamp(node.createdAt)}，状态更新于 ${formatStamp(node.statusChangedAt)}`;
        linearButton.setAttribute('aria-label', aria);
      }
    } else if (state.view === 'list') {
      renderList(getGroup());
    }
  }

  // 内容与备注编辑只更新 updatedAt；statusChangedAt 只由 setNodeStatus 写入。
  function commitInlineField(field) {
    const fieldName = field.dataset.nodeField;
    if (!fieldName) return;
    const task = getTask();
    const node = getNode(task);
    if (!task || !node) return;
    const group = getGroup();
    const backupInfo = ephemeral.inlineEdit && ephemeral.inlineEdit.nodeId === node.id
      && ephemeral.inlineEdit.field === fieldName ? ephemeral.inlineEdit : null;
    if (!backupInfo) return;
    const backup = backupInfo.value;
    let value = field.value;
    let restoreMessage = '';
    if (fieldName === 'name') {
      value = value.trim();
      if (!value) {
        value = backup || '未命名节点';
        restoreMessage = '名称不能为空，已恢复';
      }
    } else if (fieldName === 'owner') {
      value = value.trim();
      if (!value) {
        value = backup || USER;
        restoreMessage = '负责人不能为空，已恢复';
      }
    } else if (fieldName === 'due') {
      if (!value) {
        value = backup || node.due;
        restoreMessage = '计划日期不能为空，已恢复';
      }
    } else if (fieldName === 'desc') {
      value = value.trim();
    } else if (fieldName === 'links') {
      value = value.trim();
    }
    field.value = value;
    node[fieldName] = value;
    const changed = String(value) !== String(backup);
    const stateEl = $('#inlineEditState');
    if (changed) {
      // 编辑备注/标题/负责人/日期不会触碰 status 或 statusChangedAt。
      node.updatedAt = nowStamp();
      touchGroup(group);
      saveState();
      renderOverview(group);
      updateNodeMirrors(node);
      if (stateEl) stateEl.textContent = `已保存 · ${formatStamp(node.updatedAt).split(' ').pop()}`;
      showToast('节点内容已保存');
    } else {
      updateNodeMirrors(node);
      if (stateEl) {
        if (restoreMessage) stateEl.textContent = restoreMessage;
        else if (backupInfo.dirty) stateEl.textContent = '修改后自动保存';
      }
      if (restoreMessage) showToast(restoreMessage);
    }
    if (fieldName === 'desc') autoGrowDetailDesc();
    if (fieldName === 'links') autoGrowDetailLinks();
    if (document.activeElement === field) {
      ephemeral.inlineEdit = { nodeId: node.id, field: fieldName, value: node[fieldName] ?? '', dirty: false };
    } else {
      ephemeral.inlineEdit = null;
    }
  }

  /* ---------- Node positioning for new nodes ---------- */
  function nextDesktopPosition(task, predecessor) {
    const existing = task.nodes.map((node) => node.pos.w);
    const base = predecessor && predecessor.pos ? predecessor.pos.w : [104, 250];
    const edges = [];
    for (const node of task.nodes) {
      for (const depId of node.deps || []) {
        const source = task.nodes.find((item) => item.id === depId);
        if (source) edges.push([source.pos.w, node.pos.w]);
      }
    }
    const fits = (x, y) => x >= 84 && x <= 838 && y >= 86 && y <= 438
      && existing.every(([px, py]) => Math.abs(px - x) >= 188 || Math.abs(py - y) >= 86);
    const segmentDistance = (px, py, [ax, ay], [bx, by]) => {
      const dx = bx - ax;
      const dy = by - ay;
      const lengthSquared = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lengthSquared));
      return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
    };
    let best = null;
    for (let y = 96; y <= 432; y += 28) {
      for (let x = 100; x <= 838; x += 36) {
        if (!fits(x, y)) continue;
        const nodeDistance = Math.min(...existing.map(([px, py]) => Math.hypot(px - x, py - y)));
        const edgeDistance = edges.length
          ? Math.min(...edges.map(([a, b]) => segmentDistance(x, y, a, b)))
          : 140;
        if (edgeDistance < 54) continue;
        const predecessorDistance = Math.hypot(x - base[0], y - base[1]);
        const edgeMargin = Math.min(x - 84, 838 - x, y - 86, 438 - y);
        const score = Math.min(nodeDistance, 200)
          + Math.min(edgeDistance, 125) * 1.8
          + Math.min(edgeMargin, 80) * 0.25
          - Math.max(0, predecessorDistance - 190) * 0.35
          - Math.max(0, 70 - predecessorDistance) * 0.4;
        if (!best || score > best.score) best = { x, y, score };
      }
    }
    if (best) return [best.x, best.y];

    const offsets = [
      [190, 70], [190, -70], [190, 0], [0, 102], [0, -102], [190, 140], [190, -140],
      [-190, 100], [-190, -100], [95, 104], [-95, 104], [95, -104], [-95, -104],
      [280, 0], [0, 196]
    ];
    for (const [ox, oy] of offsets) {
      const x = Math.round(base[0] + ox);
      const y = Math.round(base[1] + oy);
      if (fits(x, y)) return [x, y];
    }
    for (let y = 104; y <= 430; y += 86) {
      for (let x = 108; x <= 830; x += 180) {
        if (fits(x, y)) return [x, y];
      }
    }
    return [Math.min(850, base[0] + 60), Math.min(440, base[1] + 86)];
  }

  /* ---------- Node dialog ---------- */
  function fillSelect(select, options) {
    select.innerHTML = options.map((option) =>
      `<option value="${esc(option.value)}">${esc(option.label)}</option>`).join('');
  }

  function populateNodeAfterOptions(task, preferredId = '') {
    const select = $('#nodeAfter');
    const nodes = task ? task.nodes : [];
    const options = [{ value: '', label: '无（作为起点）' }].concat(nodes.map((node) => ({
      value: node.id, label: `${node.name}（${STATUS[node.status].label}）`
    })));
    fillSelect(select, options);
    if (preferredId && nodes.some((node) => node.id === preferredId)) select.value = preferredId;
    else select.value = '';
  }

  function openNodeDialog() {
    if (isReadOnlyView()) return;
    const group = getGroup();
    const task = getTask(group);
    if (!task) {
      showToast('请先点击左侧「新建任务」，再添加节点。');
      return;
    }
    $('#nodeDialogHint').textContent = '把下一步拆成一个清楚的节点，并决定它接在谁后面；新节点默认从待开始起步。';

    fillSelect($('#nodeTask'), group.tasks.map((item) => ({ value: item.id, label: item.name })));
    $('#nodeTask').value = task.id;
    $('#nodeTask').disabled = false;
    populateNodeAfterOptions(task, state.selectedNodeId || '');
    $('#nodeAfter').disabled = false;
    $('#nodeTitle').value = '';
    $('#nodeOwner').value = USER;
    $('#nodeDue').value = todayISO(7);
    $('#nodeDesc').value = '';
    clearNodeErrors();
    if (!nodeDialog.open) nodeDialog.showModal();
    requestAnimationFrame(() => {
      const title = $('#nodeTitle');
      title.focus();
      title.select();
    });
  }

  function clearNodeErrors() {
    $('#nodeTitleError').hidden = true;
    $('#nodeTitle').removeAttribute('aria-invalid');
    $('#nodeFormError').hidden = true;
    $('#nodeFormError').textContent = '';
  }

  function handleNodeSubmit(event) {
    event.preventDefault();
    clearNodeErrors();
    const title = $('#nodeTitle').value.trim();
    const owner = $('#nodeOwner').value.trim();
    const due = $('#nodeDue').value;
    const desc = $('#nodeDesc').value.trim();
    const taskId = $('#nodeTask').value;
    const afterId = $('#nodeAfter').value;
    if (!title) {
      $('#nodeTitleError').hidden = false;
      $('#nodeTitle').setAttribute('aria-invalid', 'true');
      $('#nodeTitle').focus();
      return;
    }
    if (!owner) {
      $('#nodeFormError').textContent = '请填写负责人。';
      $('#nodeFormError').hidden = false;
      $('#nodeOwner').focus();
      return;
    }
    if (!due) {
      $('#nodeFormError').textContent = '请选择计划日期。';
      $('#nodeFormError').hidden = false;
      $('#nodeDue').focus();
      return;
    }
    const group = getGroup();
    const task = group.tasks.find((item) => item.id === taskId);
    if (!task) return;

    const predecessor = afterId ? task.nodes.find((item) => item.id === afterId) : null;
    const createdStamp = nowStamp();
    const node = {
      id: uid('node'),
      name: title,
      status: 'todo',
      createdAt: createdStamp,
      statusChangedAt: createdStamp,
      updatedAt: createdStamp,
      owner,
      due,
      desc,
      links: '',
      next: nextForStatus('todo'),
      waiting: '',
      impact: '',
      deps: predecessor ? [predecessor.id] : [],
      pos: { w: nextDesktopPosition(task, predecessor) }
    };
    task.nodes.push(node);
    touchGroup(group);
    state.selectedGroupId = group.id;
    state.selectedTaskId = task.id;
    state.selectedNodeId = node.id;
    ephemeral.inlineEdit = null;
    markRecent(node.id);
    saveState();
    nodeDialog.close();
    renderAll();
    showToast(shared ? '节点已创建 · 正保存到共享看板' : '节点已创建 · 仅保存在此浏览器');
  }

  /* ---------- Task dialog ---------- */
  function openTaskDialog() {
    if (isReadOnlyView()) return;
    fillSelect($('#taskGroup'), state.groups.map((group) => ({ value: group.id, label: group.name })));
    $('#taskGroup').value = state.selectedGroupId;
    $('#taskName').value = '';
    $('#taskGoal').value = '';
    $('#taskDue').value = todayISO(30);
    $('input[name="taskTemplate"][value="four"]').checked = true;
    clearTaskErrors();
    if (!taskDialog.open) taskDialog.showModal();
    requestAnimationFrame(() => $('#taskName').focus());
  }

  function clearTaskErrors() {
    $('#taskNameError').hidden = true;
    $('#taskName').removeAttribute('aria-invalid');
    $('#taskFormError').hidden = true;
    $('#taskFormError').textContent = '';
  }

  function handleTaskSubmit(event) {
    event.preventDefault();
    clearTaskErrors();
    const name = $('#taskName').value.trim();
    const groupId = $('#taskGroup').value;
    const due = $('#taskDue').value;
    const goal = $('#taskGoal').value.trim();
    const template = ($('input[name="taskTemplate"]:checked') || {}).value || 'four';
    const group = state.groups.find((item) => item.id === groupId);
    if (!name) {
      $('#taskNameError').hidden = false;
      $('#taskName').setAttribute('aria-invalid', 'true');
      $('#taskName').focus();
      return;
    }
    if (!group) {
      $('#taskFormError').textContent = '请选择所属分组。';
      $('#taskFormError').hidden = false;
      $('#taskGroup').focus();
      return;
    }
    if (!due) {
      $('#taskFormError').textContent = '请选择目标日期。';
      $('#taskFormError').hidden = false;
      $('#taskDue').focus();
      return;
    }
    const templates = TEMPLATE_NODES[template] || TEMPLATE_NODES.four;
    const taskId = uid('task');
    const createdStamp = nowStamp();
    const nodes = templates.map((templateNode, index) => ({
      id: uid('node'),
      name: templateNode.name,
      status: 'todo',
      createdAt: createdStamp,
      statusChangedAt: createdStamp,
      updatedAt: createdStamp,
      owner: USER,
      due,
      desc: templateNode.desc,
      links: '',
      next: templateNode.next,
      waiting: '',
      impact: '',
      deps: index === 0 ? [] : [null],
      pos: { w: templateNode.w.slice() }
    }));
    for (let index = 1; index < nodes.length; index += 1) nodes[index].deps = [nodes[index - 1].id];
    const task = {
      id: taskId,
      name,
      goal: goal || '还没有补充任务目标。',
      due,
      nodes
    };
    group.tasks.push(task);
    touchGroup(group);
    state.selectedGroupId = group.id;
    state.selectedTaskId = task.id;
    state.selectedNodeId = nodes[0].id;
    state.view = 'chart';
    ephemeral.inlineEdit = null;
    saveState();
    taskDialog.close();
    renderAll();
    showToast(`任务已创建 · ${nodes.length} 个节点已放入星图`, 3600);
  }

  /* ---------- Group dialog ---------- */
  function openGroupDialog() {
    if (isReadOnlyView()) return;
    $('#groupName').value = '';
    $('#groupDesc').value = '';
    $('#groupNameError').hidden = true;
    $('#groupName').removeAttribute('aria-invalid');
    $('#groupFormError').hidden = true;
    $('#groupFormError').textContent = '';
    if (!groupDialog.open) groupDialog.showModal();
    requestAnimationFrame(() => $('#groupName').focus());
  }

  function handleGroupSubmit(event) {
    event.preventDefault();
    $('#groupNameError').hidden = true;
    $('#groupName').removeAttribute('aria-invalid');
    $('#groupFormError').hidden = true;
    $('#groupFormError').textContent = '';
    const name = $('#groupName').value.trim();
    const summary = $('#groupDesc').value.trim();
    if (!name) {
      $('#groupNameError').hidden = false;
      $('#groupName').setAttribute('aria-invalid', 'true');
      $('#groupName').focus();
      return;
    }
    const group = {
      id: uid('group'),
      name,
      period: '',
      updated: '刚刚',
      summary: summary || '还没有填写分组说明。',
      tasks: [],
      archivedTasks: []
    };
    state.groups.push(group);
    state.selectedGroupId = group.id;
    state.selectedTaskId = null;
    state.selectedNodeId = null;
    state.view = 'chart';
    ephemeral.inlineEdit = null;
    const mobile = isMobileRail();
    if (mobile) closeRail({ restoreFocus: false });
    saveState();
    groupDialog.close();
    if (mobile) {
      renderAll();
      menuBtn.focus();
    } else {
      renderAll({ focus: '#newTaskBtn' });
    }
    showToast('分组已创建 · 在左侧点击「新建任务」开始填充');
  }

  /* ---------- Rename task dialog ---------- */
  function clearRenameTaskErrors() {
    $('#renameTaskNameError').textContent = '请填写任务名称。';
    $('#renameTaskNameError').hidden = true;
    $('#renameTaskName').removeAttribute('aria-invalid');
  }

  function openRenameTaskDialog(groupId, taskId) {
    if (isReadOnlyView()) return;
    const group = state.groups.find((item) => item.id === groupId);
    const task = group && group.tasks.find((item) => item.id === taskId);
    if (!group || !task) return;
    ephemeral.renameTaskTarget = { groupId: group.id, taskId: task.id };
    $('#renameTaskName').value = task.name;
    clearRenameTaskErrors();
    if (!renameTaskDialog.open) renameTaskDialog.showModal();
    requestAnimationFrame(() => {
      const input = $('#renameTaskName');
      input.focus();
      input.select();
    });
  }

  function handleRenameTaskSubmit(event) {
    event.preventDefault();
    clearRenameTaskErrors();
    const input = $('#renameTaskName');
    const name = input.value.trim();
    if (!name) {
      $('#renameTaskNameError').hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    if (name.length > 100) {
      $('#renameTaskNameError').textContent = '任务名称最多 100 个字符。';
      $('#renameTaskNameError').hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    const target = ephemeral.renameTaskTarget;
    if (!target) {
      renameTaskDialog.close();
      return;
    }
    const group = state.groups.find((item) => item.id === target.groupId);
    const task = group && group.tasks.find((item) => item.id === target.taskId);
    if (!group || !task) {
      renameTaskDialog.close();
      return;
    }
    if (name === task.name) {
      renameTaskDialog.close();
      return;
    }
    const sameTask = state.selectedGroupId === group.id && state.selectedTaskId === task.id;
    task.name = name;
    touchGroup(group);
    if (!sameTask) {
      state.selectedGroupId = group.id;
      state.selectedTaskId = task.id;
      state.selectedNodeId = defaultSelectionForTask(task);
    }
    ephemeral.inlineEdit = null;
    ephemeral.renameTaskTarget = null;
    saveState();
    renameTaskDialog.close();
    renderAll();
    focusCurrentNavSelection();
    showToast('任务名称已保存');
  }

  /* ---------- Rail ---------- */
  function isMobileRail() {
    return window.matchMedia('(max-width: 980px)').matches;
  }
  function openRail() {
    if (!isMobileRail()) return;
    document.body.classList.add('rail-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    rail.removeAttribute('inert');
    rail.removeAttribute('aria-hidden');
    shellEl.setAttribute('inert', '');
    railScrim.tabIndex = 0;
    window.setTimeout(() => railClose.focus(), 180);
  }
  function closeRail({ restoreFocus = true } = {}) {
    if (!document.body.classList.contains('rail-open')) return;
    closeNavMenu({ restoreFocus: false });
    document.body.classList.remove('rail-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    railScrim.tabIndex = -1;
    shellEl.removeAttribute('inert');
    if (isMobileRail()) {
      rail.setAttribute('inert', '');
      rail.setAttribute('aria-hidden', 'true');
    }
    if (restoreFocus) menuBtn.focus();
  }
  function syncRailMode() {
    if (!isMobileRail()) {
      if (document.body.classList.contains('rail-open')) {
        document.body.classList.remove('rail-open');
        shellEl.removeAttribute('inert');
        railScrim.tabIndex = -1;
      }
      menuBtn.setAttribute('aria-expanded', 'false');
      rail.removeAttribute('inert');
      rail.removeAttribute('aria-hidden');
    } else if (!document.body.classList.contains('rail-open')) {
      rail.setAttribute('inert', '');
      rail.setAttribute('aria-hidden', 'true');
      shellEl.removeAttribute('inert');
    }
  }

  /* ---------- View / reset / link ---------- */
  function setView(view) {
    if (view !== 'chart' && view !== 'list') return;
    if (state.view === view) return;
    state.view = view;
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
  }
  function resetDemo() {
    if (shared) {
      showToast('共享看板不能恢复演示数据；请在电脑上使用恢复脚本处理备份');
      return;
    }
    const confirmed = window.confirm('恢复演示数据后，你在这个浏览器里做的修改会被清除。要继续吗？');
    if (!confirmed) return;
    state = {
      groups: createSeedGroups(),
      archivedGroups: [],
      selectedGroupId: 'growth',
      selectedTaskId: 'onboarding',
      selectedNodeId: 'n-align',
      view: 'chart'
    };
    ephemeral.inlineEdit = null;
    closeNavMenu({ restoreFocus: false });
    ephemeral.recentNodeId = null;
    ephemeral.hasRevealed = false;
    if (ephemeral.recentTimer) window.clearTimeout(ephemeral.recentTimer);
    try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
    if (document.body.classList.contains('rail-open')) closeRail({ restoreFocus: false });
    renderAll();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    showToast('已恢复演示数据');
  }
  /* ---------- Printable board export (current group's active tasks) ---------- */
  function renderPrintReport() {
    const group = getGroup();
    if (!group) {
      printReport.innerHTML = '';
      return;
    }
    const stats = groupStats(group);
    const tasksMarkup = group.tasks.length ? group.tasks.map((task) => {
      const taskInfo = taskStats(task);
      const complete = taskIsComplete(task);
      const rows = task.nodes.length ? task.nodes.map((node) => {
        const note = node.desc ? `<div class="print-note"><strong>备注</strong> ${esc(node.desc)}</div>` : '';
        const links = node.links
          ? `<div class="print-links">${node.links.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => `<div>${esc(line)}</div>`).join('')}</div>`
          : '';
        return `<tr>
          <td class="print-node-cell"><div class="print-node-title">${esc(node.name)}</div>${note}${links}</td>
          <td><span class="print-status status-${node.status}">${STATUS[node.status].label}</span></td>
          <td>${esc(node.owner)}</td>
          <td>${esc(formatDate(node.due))}</td>
          <td class="print-times"><span>创建 ${esc(formatCompactStamp(node.createdAt))}</span><span>更改 ${esc(formatCompactStamp(node.statusChangedAt))}</span></td>
        </tr>`;
      }).join('') : '<tr><td class="print-empty-row" colspan="5">这个任务还没有节点。</td></tr>';
      return `<section class="print-task">
        <header class="print-task-head">
          <h2>${esc(task.name)}${complete ? '<span class="print-complete">已完成</span>' : ''}</h2>
          <span>${taskInfo.counts.done} / ${taskInfo.total} 个节点已完成</span>
        </header>
        <table class="print-table">
          <thead><tr><th>节点 / 备注 / 工作链接</th><th>状态</th><th>负责人</th><th>计划日期</th><th>时间</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </section>`;
    }).join('') : '<p class="print-empty">这个分组还没有任务。</p>';
    printReport.innerHTML = `
      <header class="print-head">
        <div class="print-brand">星图 · 工作进展看板</div>
        <h1>${esc(group.name)}</h1>
        ${group.period ? `<p class="print-period">${esc(group.period)}</p>` : ''}
        ${group.summary ? `<p class="print-summary">${esc(group.summary)}</p>` : ''}
        <div class="print-overview">
          <strong>${stats.pct}%</strong>
          <span>整体进度</span>
          <span>已完成 ${stats.counts.done} / ${stats.total} 个节点</span>
          <span class="print-counts">已完成 ${stats.counts.done} · 进行中 ${stats.counts.doing} · 需关注 ${stats.counts.blocked} · 待开始 ${stats.counts.todo}</span>
        </div>
      </header>
      ${tasksMarkup}
      <footer class="print-foot">生成于 ${esc(formatStamp(nowStamp()))} · 星图工作进展看板 · 当前分组「${esc(group.name)}」的活动任务（不含已归档）</footer>`;
  }

  function exportBoardPdf() {
    renderPrintReport();
    window.print();
  }

  /* ---------- Shared board sync (optional local backend) ---------- */
  function isReadOnlyView() {
    return Boolean(shared && shared.role === 'view');
  }

  function applySharedRoleChrome() {
    const readOnly = isReadOnlyView();
    document.documentElement.classList.toggle('is-readonly', readOnly);
    if (!shared || !shared.ready) return;
    footNotice.textContent = readOnly ? '共享看板 · 只读查看' : '共享看板 · 改动实时保存并同步给所有访问者';
    railDemoTitle.textContent = readOnly ? '只读查看' : '共享看板';
    railDemoText.textContent = readOnly ? '编辑请使用可编辑链接' : '改动实时保存给所有访问者';
    applyReadOnlyUi();
  }

  function applyReadOnlyUi() {
    const readOnly = isReadOnlyView();
    document.documentElement.classList.toggle('is-readonly', readOnly);
    groupSummary.readOnly = readOnly;
    groupSummary.setAttribute('aria-label', readOnly ? '分组说明（只读）' : '分组说明（可直接编辑）');
    detailPanel.setAttribute('aria-label', readOnly ? '节点详情（只读）' : '节点详情（可直接编辑）');
    for (const field of detailPanel.querySelectorAll('[data-node-field]')) field.readOnly = readOnly;
    for (const button of detailPanel.querySelectorAll('.status-option')) button.disabled = readOnly;
    const descField = $('#nodeDescInput');
    if (descField) descField.placeholder = readOnly ? '暂无备注' : '填写这个节点的备注…';
    const linksField = $('#nodeLinkInput');
    if (linksField) linksField.placeholder = readOnly ? '暂无工作链接或文字' : '可粘贴工作链接或文字…';
    groupSummary.placeholder = readOnly ? '暂无分组说明' : '写一句话说明这个分组…';
    const statusGroup = detailPanel.querySelector('.status-options');
    if (statusGroup) statusGroup.setAttribute('aria-label', readOnly ? '节点状态（只读）' : '更改节点状态');
    const deleteButton = $('#deleteNodeBtn');
    if (deleteButton) deleteButton.hidden = readOnly;
  }

  function sharedBoardSnapshot() {
    return { groups: shareApi.clone(state.groups), archivedGroups: shareApi.clone(state.archivedGroups || []) };
  }

  function sharedUiPayload() {
    return {
      selectedGroupId: state.selectedGroupId,
      selectedTaskId: state.selectedTaskId,
      selectedNodeId: state.selectedNodeId,
      view: state.view
    };
  }

  function persistSharedUiState() {
    try { localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(sharedUiPayload())); } catch (error) { /* best effort */ }
  }

  function setSyncStatus(kind) {
    if (!syncStatus) return;
    syncStatus.dataset.state = kind;
    const time = nowStamp().split(' ').pop();
    let text = ({
      connecting: '正在连接共享服务…',
      saving: '正在保存…',
      synced: `已同步 · ${time}`,
      offline: '共享服务离线 · 修改尚未保存',
      missing: '等待共享链接'
    })[kind] || '正在连接共享服务…';
    if (isReadOnlyView() && kind === 'synced') text = `只读查看 · 已同步 · ${time}`;
    if (isReadOnlyView() && kind === 'offline') text = '共享服务离线 · 只读查看不可用';
    syncStatus.textContent = text;
  }

  function showSharedGate(kind) {
    // Native modal dialogs sit in the top layer above any z-index. A network
    // failure must not leave one interactive while the whole board is locked.
    for (const dialog of [nodeDialog, taskDialog, renameTaskDialog, groupDialog]) {
      if (dialog.open) dialog.close();
    }
    const copy = {
      connecting: {
        title: '正在连接共享看板…', text: '正在从共享服务读取最新内容。', retry: false,
        note: '共享服务运行在一台工作电脑上；电脑关机或服务暂停时，页面会暂时无法读取。'
      },
      offline: {
        title: '共享看板暂时离线', text: '没有连接到共享服务。请确认工作电脑已开机并运行共享服务，然后重新连接。', retry: true,
        note: '共享数据保存在那台电脑上；它离线时页面不会读取旧数据，也不能编辑。'
      },
      'missing-key': {
        title: '需要完整的共享链接', text: '这条地址里没有访问密钥。请向看板所有者索取带 #key=… 的完整共享链接。', retry: false,
        note: '访问密钥只放在链接的 # 后面，不会发送给 GitHub Pages 的服务器。'
      },
      'missing-api': {
        title: '共享服务地址还没配置', text: '这条链接带了访问密钥，但页面还不知道后端 HTTPS 地址。请让所有者在 config.js 里填写 apiBase 后再打开。', retry: false,
        note: '访问密钥不要写进 config.js；那里只放隧道的 HTTPS 地址。'
      },
      unauthorized: {
        title: '共享链接已失效', text: '共享服务不接受这条链接里的访问密钥。请向看板所有者要一条新的共享链接。', retry: false,
        note: '共享服务正在运行，只是当前密钥无效。'
      },
      invalid: {
        title: '这次修改没有保存成功', text: '共享服务拒绝了刚刚的修改。点击重新连接读取最新内容后再试。', retry: true,
        note: '如果反复出现，请刷新页面或联系看板所有者。'
      },
      'too-large': {
        title: '看板内容超过了大小上限', text: '这次修改太大，没有保存成功。请减少节点或备注后再试；点击“重新连接”会放弃这次未保存的修改并载入共享看板上的最新版本。', retry: true,
        note: '共享服务单次保存的看板数据上限为 1.5 MB（请求体上限 2 MB）；超限时不会自动重试。'
      }
    }[kind] || { title: '共享看板暂时离线', text: '暂时无法读取共享看板。', retry: true, note: '' };
    sharedGateTitle.textContent = copy.title;
    sharedGateText.textContent = copy.text;
    sharedGateNote.textContent = copy.note;
    sharedRetryBtn.hidden = !copy.retry;
    sharedRetryBtn.disabled = false;
    sharedRetryBtn.textContent = '重新连接';
    const wasHidden = sharedGate.hidden;
    sharedGate.hidden = false;
    appEl.setAttribute('inert', '');
    if (skipLink) skipLink.setAttribute('inert', '');
    if (wasHidden) {
      requestAnimationFrame(() => {
        if (copy.retry) sharedRetryBtn.focus({ preventScroll: true });
        else sharedGateCard.focus({ preventScroll: true });
      });
    }
  }

  function hideSharedGate() {
    if (sharedGate.hidden) return;
    const focusWasInGate = sharedGate.contains(document.activeElement);
    sharedGate.hidden = true;
    appEl.removeAttribute('inert');
    if (skipLink) skipLink.removeAttribute('inert');
    if (focusWasInGate) requestAnimationFrame(() => $('#main').focus({ preventScroll: true }));
  }

  function captureSharedActiveField() {
    if (isReadOnlyView()) return null;
    const active = document.activeElement;
    if (!active) return null;
    const selection = () => {
      try { return [active.selectionStart, active.selectionEnd]; } catch (error) { return [null, null]; }
    };
    if (active === groupSummary) {
      const [start, end] = selection();
      return { kind: 'summary', groupId: state.selectedGroupId, value: active.value, start, end };
    }
    if (detailPanel.contains(active) && active.matches('[data-node-field]')) {
      const node = getNode();
      if (!node) return null;
      const [start, end] = selection();
      return { kind: 'node', nodeId: node.id, field: active.dataset.nodeField, value: active.value, start, end };
    }
    return null;
  }

  function restoreSharedActiveField(captured) {
    if (!captured) return { restored: false, lost: false };
    if (captured.kind === 'summary') {
      if (state.selectedGroupId !== captured.groupId) return { restored: false, lost: true };
      groupSummary.value = captured.value;
      groupSummary.focus({ preventScroll: true });
      if (typeof captured.start === 'number') groupSummary.setSelectionRange(captured.start, captured.end);
      autoGrowGroupSummary();
      return { restored: true, lost: false };
    }
    const node = getNode();
    const field = node && node.id === captured.nodeId
      ? detailPanel.querySelector(`[data-node-field="${cssEscape(captured.field)}"]`) : null;
    if (!field) return { restored: false, lost: true };
    field.value = captured.value;
    field.focus({ preventScroll: true });
    if (typeof captured.start === 'number') {
      try { field.setSelectionRange(captured.start, captured.end); } catch (error) { /* date input */ }
    }
    if (captured.field === 'desc') autoGrowDetailDesc();
    if (captured.field === 'links') autoGrowDetailLinks();
    return { restored: true, lost: false };
  }

  function sharedApplyServerBoard(board, meta = {}) {
    if (!shared || !board) return;
    const current = sharedBoardSnapshot();
    const conflicts = meta.conflicts || [];
    if (shareApi.boardsEqual(current, board)) {
      if (conflicts.length) showToast(meta.origin === 'save'
        ? '有同时修改的内容，已采用你刚才保存的版本'
        : '有协作者同时修改了同一内容，已采用最新保存的版本');
      return;
    }
    const captured = captureSharedActiveField();
    state.groups = shareApi.clone(board.groups);
    state.archivedGroups = shareApi.clone(board.archivedGroups || []);
    if (!state.groups.some((group) => group.id === state.selectedGroupId)) {
      state.selectedGroupId = state.groups[0].id;
    }
    ephemeral.inlineEdit = null;
    ephemeral.groupSummaryEdit = null;
    renderAll();
    const activeResult = restoreSharedActiveField(captured);
    persistSharedUiState();
    if (captured) {
      if (activeResult.lost) showToast('共享看板已更新；你刚才编辑的节点或分组已被移除');
      else if (activeResult.restored) showToast('共享看板已更新，正在输入的内容已保留');
    } else if (conflicts.length) {
      showToast(meta.origin === 'save'
        ? '有同时修改的内容，已采用你刚才保存的版本'
        : '有协作者同时修改了同一内容，已采用最新保存的版本');
    }
  }

  function sharedQueueLocalBoard() {
    if (!shared || !shared.ready || shared.role === 'view') return;
    const snapshot = sharedBoardSnapshot();
    if (shared.pendingBoard) {
      if (shareApi.boardsEqual(snapshot, shared.pendingBoard)) return;
    } else if (shared.sending) {
      if (shareApi.boardsEqual(snapshot, shared.inflightBoard)) return;
    } else if (shareApi.boardsEqual(snapshot, shared.baseBoard)) {
      return;
    }
    shared.pendingBoard = snapshot;
    shared.pendingVersion += 1;
    if (!shared.sending) {
      if (shared.connected) setSyncStatus('saving');
      void sharedFlush();
    }
  }

  async function sharedFlush() {
    if (!shared || !shared.ready || shared.sending || !shared.pendingBoard) return;
    const sentBoard = shared.pendingBoard;
    const sentVersion = shared.pendingVersion;
    shared.pendingBoard = null;
    shared.sending = true;
    shared.inflightBoard = sentBoard;
    setSyncStatus('saving');
    try {
      const res = await shareApi.saveBoard(shared.config, shared.revision, sentBoard);
      shared.sending = false;
      shared.inflightBoard = null;
      shared.revision = res.revision;
      shared.baseBoard = res.board;
      shared.connected = true;
      shared.offline = false;
      shared.authFailed = false;
      shared.blockedError = false;
      hideSharedGate();
      if (shared.pendingBoard) {
        const merged = shareApi.threeWayMerge(sentBoard, shared.pendingBoard, res.board);
        const combinedConflicts = [...new Set([...(res.conflicts || []), ...merged.conflicts])];
        shared.pendingBoard = merged.board;
        sharedApplyServerBoard(merged.board, { origin: 'save', conflicts: combinedConflicts });
        if (shareApi.boardsEqual(shared.pendingBoard, shared.baseBoard)) {
          shared.pendingBoard = null;
          setSyncStatus('synced');
        } else {
          setSyncStatus('saving');
          void sharedFlush();
        }
      } else {
        sharedApplyServerBoard(res.board, { origin: 'save', conflicts: res.conflicts || [] });
        setSyncStatus('synced');
        if ((res.conflicts || []).length === 0) showToast('已保存到共享看板');
      }
    } catch (error) {
      shared.sending = false;
      shared.inflightBoard = null;
      if (!shared.pendingBoard) {
        shared.pendingBoard = sentBoard;
        shared.pendingVersion = sentVersion;
      }
      if (error.code === 'read_only') {
        shared.role = 'view';
        shared.pendingBoard = null;
        shared.connected = true;
        shared.offline = false;
        shared.blockedError = false;
        applySharedRoleChrome();
        hideSharedGate();
        setSyncStatus('synced');
        showToast('这是只读链接，不能保存修改');
        return;
      }
      if (error.code === 'stale' && error.data && error.data.board) {
        shared.pendingBoard = null;
        shared.revision = error.data.revision;
        shared.baseBoard = error.data.board;
        shared.connected = true;
        shared.offline = false;
        sharedApplyServerBoard(error.data.board, { origin: 'poll', conflicts: [] });
        hideSharedGate();
        setSyncStatus('synced');
        showToast('共享看板已被大幅更新，刚未保存的修改没有提交');
        return;
      }
      sharedMarkFailed(error);
    }
  }

  function sharedMarkFailed(error) {
    shared.connected = false;
    shared.offline = true;
    setSyncStatus('offline');
    if (error && error.code === 'unauthorized') {
      shared.authFailed = true;
      showSharedGate('unauthorized');
    } else if (error && error.code === 'invalid') {
      shared.blockedError = true;
      showSharedGate('invalid');
    } else if (error && error.code === 'too_large') {
      shared.blockedError = true;
      showSharedGate('too-large');
    } else {
      shared.authFailed = false;
      shared.blockedError = false;
      showSharedGate('offline');
    }
  }

  async function sharedRetry(manual = false) {
    if (!shared || !shared.ready || shared.retrying || shared.loading || shared.sending) return;
    if (manual && shared.blockedError) {
      // The server rejected the pending shape; read the authoritative board instead of resending it.
      shared.pendingBoard = null;
      shared.blockedError = false;
    }
    shared.retrying = true;
    if (manual) {
      sharedRetryBtn.disabled = true;
      sharedRetryBtn.textContent = '正在连接…';
    }
    try {
      // The quick-tunnel hostname changes whenever workday rebuilds its tunnel.
      // A tab that stayed open on the old hostname must not stay offline forever:
      // reread the public config.js (cache-busted) and switch to the new API base.
      await refreshSharedConfigIfChanged(manual);
      if (shared.pendingBoard) {
        await sharedFlush();
      } else {
        shared.loading = true;
        try {
          const res = await shareApi.fetchBoard(shared.config, 5000);
          shared.revision = res.revision;
          shared.baseBoard = res.board;
          shared.role = res.role === 'view' ? 'view' : 'edit';
          shared.connected = true;
          shared.offline = false;
          shared.authFailed = false;
          shared.blockedError = false;
          shared.loading = false;
          applySharedRoleChrome();
          sharedApplyServerBoard(res.board, { origin: 'poll', conflicts: [] });
          hideSharedGate();
          setSyncStatus('synced');
        } catch (error) {
          shared.loading = false;
          sharedMarkFailed(error);
        }
      }
    } finally {
      shared.retrying = false;
      sharedRetryBtn.disabled = false;
      sharedRetryBtn.textContent = '重新连接';
    }
    if (!shared.connected && manual && !shared.authFailed) sharedRetryBtn.focus({ preventScroll: true });
  }

  async function sharedPoll() {
    if (!shared || !shared.ready || !shared.connected || shared.sending || shared.loading || shared.retrying || shared.pendingBoard) return;
    try {
      const res = await shareApi.fetchBoard(shared.config, 4000);
      if (!shared.connected || shared.sending || shared.loading || shared.retrying || shared.pendingBoard) return;
      if ((res.role === 'view' ? 'view' : 'edit') !== shared.role) {
        shared.role = res.role === 'view' ? 'view' : 'edit';
        applySharedRoleChrome();
      }
      if (res.revision > shared.revision) {
        shared.revision = res.revision;
        shared.baseBoard = res.board;
        sharedApplyServerBoard(res.board, { origin: 'poll', conflicts: res.conflicts || [] });
        setSyncStatus('synced');
      } else if (res.revision === shared.revision) {
        setSyncStatus('synced');
      }
    } catch (error) {
      if (shared.sending) return;
      sharedMarkFailed(error);
    }
  }

  async function refreshSharedConfigIfChanged(force = false) {
    if (!shared || !shared.ready || !shared.config || !shared.config.apiBase || !shared.config.key) return false;
    const hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.get('api')) return false;
    const now = Date.now();
    if (!force && now - lastSharedConfigCheck < 10000) return false;
    lastSharedConfigCheck = now;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(`config.js?ts=${now}`, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) return false;
      const text = await response.text();
      const match = text.match(/^\s*apiBase:\s*"([^"]*)"/m);
      const next = match ? match[1].trim().replace(/\/+$/, '') : '';
      if (!/^https?:\/\//i.test(next) || next === shared.config.apiBase) return false;
      shared.config.apiBase = next;
      if (window.STARMAP_CONFIG) window.STARMAP_CONFIG.apiBase = next;
      return true;
    } catch (error) {
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  function sharedTick() {
    if (!shared || !shared.ready || document.hidden) return;
    if (shared.connected) {
      if (!shared.sending && !shared.loading && !shared.retrying) void sharedPoll();
    } else if (!shared.authFailed && !shared.blockedError && !shared.loading && !shared.sending && !shared.retrying) {
      void sharedRetry(false);
    }
  }

  async function sharedBootstrap() {
    if (!shared || !shared.ready || shared.loading) return;
    shared.loading = true;
    try {
      const res = await shareApi.fetchBoard(shared.config, 5000);
      shared.loading = false;
      shared.revision = res.revision;
      shared.baseBoard = res.board;
      shared.role = res.role === 'view' ? 'view' : 'edit';
      applySharedRoleChrome();
      shared.connected = true;
      shared.offline = false;
      sharedApplyServerBoard(res.board, { origin: 'poll', conflicts: [] });
      hideSharedGate();
      setSyncStatus('synced');
    } catch (error) {
      shared.loading = false;
      sharedMarkFailed(error);
    }
  }

  function initSharedMode() {
    if (!shareConfig.enabled || !shareApi) return;
    localOnlyNotice.hidden = true;
    syncStatus.hidden = false;
    footNotice.textContent = '共享看板 · 改动实时保存并同步给所有访问者';
    railDemoTitle.textContent = '共享看板';
    railDemoText.textContent = '改动实时保存给所有访问者';
    rail.setAttribute('aria-label', '任务分组与共享说明');
    resetDemoBtn.hidden = true;
    document.documentElement.classList.add('shared-mode');
    shared = {
      config: shareConfig, revision: 0, baseBoard: null,
      pendingBoard: null, pendingVersion: 0, sending: false, inflightBoard: null,
      loading: false, retrying: false, connected: false, offline: false,
      authFailed: false, blockedError: false, role: null, ready: Boolean(shareConfig.ready)
    };
    if (!shared.ready) {
      showSharedGate(shareConfig.reason === 'missing-api' ? 'missing-api' : 'missing-key');
      setSyncStatus('missing');
      return;
    }
    showSharedGate('connecting');
    setSyncStatus('connecting');
    void sharedBootstrap();
    window.setInterval(sharedTick, 1500);
    window.addEventListener('online', () => { if (shared && !shared.connected) void sharedRetry(false); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sharedTick(); });
    window.addEventListener('beforeunload', (event) => {
      if (!shared || !shared.ready) return;
      if (shared.pendingBoard || shared.sending) {
        event.preventDefault();
        event.returnValue = '';
      }
    });
  }

  /* ---------- Dragging nodes ---------- */
  function beginNodeDrag(event, button) {
    if (isReadOnlyView()) return;
    const stage = $('#chartStage');
    if (!stage || ephemeral.drag) return;
    const stageRect = stage.getBoundingClientRect();
    const rect = button.getBoundingClientRect();
    if (stageRect.width < 2 || stageRect.height < 2) return;
    const leftPx = rect.left + rect.width / 2 - stageRect.left;
    const topPx = rect.top + rect.height / 2 - stageRect.top;
    ephemeral.drag = {
      pointerId: event.pointerId,
      nodeId: button.dataset.nodeId,
      taskId: state.selectedTaskId,
      button,
      stage,
      startX: event.clientX,
      startY: event.clientY,
      startLeftPx: leftPx,
      startTopPx: topPx,
      lastLeftPx: leftPx,
      lastTopPx: topPx,
      width: rect.width,
      height: rect.height,
      stageWidth: stageRect.width,
      stageHeight: stageRect.height,
      moved: false
    };
    try {
      button.setPointerCapture(event.pointerId);
    } catch (error) {
      /* 指针捕获失败时，window 上的监听仍可完成拖动。 */
    }
  }

  function moveNodeDrag(event) {
    const drag = ephemeral.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(deltaX, deltaY) < 5) return;
    if (!drag.moved) {
      drag.moved = true;
      drag.button.classList.add('is-dragging');
      document.body.classList.add('is-dragging-node');
    }
    if (event.cancelable) event.preventDefault();
    const minX = drag.width / 2 + 4;
    const maxX = drag.stageWidth - drag.width / 2 - 4;
    const minY = drag.height / 2 + 4;
    const maxY = drag.stageHeight - drag.height / 2 - 4;
    drag.lastLeftPx = clamp(drag.startLeftPx + deltaX, Math.min(minX, maxX), Math.max(minX, maxX));
    drag.lastTopPx = clamp(drag.startTopPx + deltaY, Math.min(minY, maxY), Math.max(minY, maxY));
    drag.button.style.left = `${((drag.lastLeftPx / drag.stageWidth) * 100).toFixed(3)}%`;
    drag.button.style.top = `${((drag.lastTopPx / drag.stageHeight) * 100).toFixed(3)}%`;
    scheduleEdges();
  }

  function finishNodeDrag(event, cancelled = false) {
    const drag = ephemeral.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    ephemeral.drag = null;
    try {
      drag.button.releasePointerCapture(drag.pointerId);
    } catch (error) {
      /* ignore */
    }
    drag.button.classList.remove('is-dragging');
    document.body.classList.remove('is-dragging-node');
    if (!drag.moved) return;
    ephemeral.suppressClick = true;
    window.setTimeout(() => { ephemeral.suppressClick = false; }, 220);
    if (cancelled || state.selectedTaskId !== drag.taskId) {
      renderAll();
      return;
    }
    const task = getTask();
    const node = task && task.nodes.find((item) => item.id === drag.nodeId);
    if (!node) return;
    if (isNarrow()) {
      node.pos.m = [
        clamp(drag.lastLeftPx / drag.stageWidth, 0, 1),
        clamp(drag.lastTopPx / drag.stageHeight, 0, 1)
      ];
    } else {
      node.pos.w = [
        clamp((drag.lastLeftPx / drag.stageWidth) * 920, 0, 920),
        clamp((drag.lastTopPx / drag.stageHeight) * 520, 0, 520)
      ];
    }
    state.selectedNodeId = node.id;
    ephemeral.inlineEdit = null;
    saveState();
    renderAll();
    showToast(shared ? '节点位置已保存 · 正保存到共享看板' : '节点位置已保存 · 仅保存在此浏览器');
  }

  /* ---------- Events ---------- */
  groupList.addEventListener('click', (event) => {
    const menuTrigger = event.target.closest('[data-nav-menu-trigger]');
    if (menuTrigger) {
      if (!navMenu.hidden && ephemeral.navMenuTrigger === menuTrigger) closeNavMenu();
      else openNavMenu(menuTrigger);
      return;
    }
    const archiveAction = event.target.closest('[data-archive-action]');
    if (archiveAction) {
      handleNavMenuAction(
        archiveAction.dataset.archiveAction,
        archiveAction.dataset.archiveGroupId,
        archiveAction.dataset.archiveTaskId || ''
      );
      return;
    }
    const taskButton = event.target.closest('[data-nav-task-id]');
    if (taskButton) {
      selectNavTask(taskButton.dataset.navGroupId, taskButton.dataset.navTaskId);
      return;
    }
    const groupButton = event.target.closest('[data-group-id]');
    if (groupButton) selectGroup(groupButton.dataset.groupId);
  });

  navMenu.addEventListener('click', (event) => {
    const item = event.target.closest('[data-menu-action]');
    if (!item || item.disabled) return;
    handleNavMenuAction(item.dataset.menuAction, item.dataset.menuGroupId, item.dataset.menuTaskId || '');
    if (window.matchMedia('(max-width: 980px)').matches) closeRail();
  });

  document.addEventListener('click', (event) => {
    if (navMenu.hidden) return;
    if (event.target.closest('#navMenu, [data-nav-menu-trigger]')) return;
    closeNavMenu({ restoreFocus: false });
  });
  window.addEventListener('scroll', () => {
    if (!navMenu.hidden) closeNavMenu({ restoreFocus: false });
  }, true);

  $$('.view-btn').forEach((button) => {
    button.addEventListener('click', () => setView(button.dataset.view));
  });

  mapPanel.addEventListener('click', (event) => {
    if (ephemeral.suppressClick) {
      ephemeral.suppressClick = false;
      return;
    }
    const nodeButton = event.target.closest('.map-node');
    if (nodeButton) {
      selectNode(nodeButton.dataset.nodeId, null, 'map');
      return;
    }
    const renameButton = event.target.closest('[data-rename-task]');
    if (renameButton) {
      openRenameTaskDialog(renameButton.dataset.renameGroupId, renameButton.dataset.renameTaskId);
      return;
    }
    if (event.target.closest('[data-open-new-node]')) openNodeDialog();
  });

  mapPanel.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!event.isPrimary) return;
    const nodeButton = event.target.closest('.map-node');
    if (!nodeButton) return;
    beginNodeDrag(event, nodeButton);
  });
  window.addEventListener('pointermove', moveNodeDrag, { passive: false });
  window.addEventListener('pointerup', (event) => finishNodeDrag(event, false));
  window.addEventListener('pointercancel', (event) => finishNodeDrag(event, true));

  linearPanel.addEventListener('click', (event) => {
    const scrollButton = event.target.closest('[data-linear-scroll]');
    if (scrollButton) {
      const scroll = $('.linear-scroll', linearPanel);
      if (scroll) {
        const direction = scrollButton.dataset.linearScroll === 'prev' ? -1 : 1;
        scroll.scrollBy({
          left: direction * Math.max(160, scroll.clientWidth * 0.7),
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
        if (prefersReducedMotion()) updateLinearScrollUi();
      }
      return;
    }
    const nodeButton = event.target.closest('[data-linear-node]');
    if (nodeButton) selectNode(nodeButton.dataset.linearNode, null, 'linear');
  });

  listPanel.addEventListener('click', (event) => {
    if (event.target.closest('[data-open-new-node]')) {
      openNodeDialog();
      return;
    }
    const nodeButton = event.target.closest('[data-list-node]');
    if (nodeButton) selectNode(nodeButton.dataset.listNode, nodeButton.dataset.listTask, 'list');
  });

  detailPanel.addEventListener('click', (event) => {
    if (event.target.closest('#deleteNodeBtn')) {
      deleteCurrentNode();
      return;
    }
    const statusButton = event.target.closest('[data-set-status]');
    if (statusButton) {
      setNodeStatus(statusButton.dataset.setStatus);
    }
  });

  detailPanel.addEventListener('focusin', (event) => {
    const field = event.target.closest('[data-node-field]');
    if (!field) return;
    const node = getNode();
    if (!node) return;
    ephemeral.inlineEdit = {
      nodeId: node.id,
      field: field.dataset.nodeField,
      value: node[field.dataset.nodeField] ?? ''
    };
  });

  detailPanel.addEventListener('input', (event) => {
    const field = event.target.closest('[data-node-field]');
    if (!field) return;
    const task = getTask();
    const node = getNode(task);
    if (!task || !node) return;
    const fieldName = field.dataset.nodeField;
    if (ephemeral.inlineEdit && ephemeral.inlineEdit.field === fieldName) ephemeral.inlineEdit.dirty = true;
    node[fieldName] = field.value;
    if (fieldName === 'desc') autoGrowDetailDesc();
    if (fieldName === 'links') autoGrowDetailLinks();
    updateNodeMirrors(node);
    const stateEl = $('#inlineEditState');
    if (stateEl) stateEl.textContent = '正在编辑…';
  });

  detailPanel.addEventListener('change', (event) => {
    const field = event.target.closest('[data-node-field]');
    if (field) commitInlineField(field);
  });

  detailPanel.addEventListener('focusout', (event) => {
    const field = event.target.closest('[data-node-field]');
    if (field) commitInlineField(field);
  });

  detailPanel.addEventListener('keydown', (event) => {
    const field = event.target.closest('[data-node-field]');
    if (!field) return;
    if (event.key === 'Enter' && (field.tagName === 'INPUT' || event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      field.blur();
    }
    if (event.key === 'Escape' && ephemeral.inlineEdit && ephemeral.inlineEdit.field === field.dataset.nodeField) {
      event.preventDefault();
      const node = getNode();
      if (node) {
        field.value = ephemeral.inlineEdit.value;
        node[field.dataset.nodeField] = field.value;
        updateNodeMirrors(node);
        if (field.dataset.nodeField === 'desc') autoGrowDetailDesc();
        if (field.dataset.nodeField === 'links') autoGrowDetailLinks();
        const stateEl = $('#inlineEditState');
        if (stateEl) stateEl.textContent = '修改已取消';
        showToast('修改已取消');
      }
      ephemeral.inlineEdit = null;
      field.blur();
    }
  });

  groupSummary.addEventListener('focusin', () => {
    const group = getGroup();
    if (!group) return;
    ephemeral.groupSummaryEdit = { groupId: group.id, value: group.summary || '', dirty: false };
  });
  groupSummary.addEventListener('input', () => {
    if (ephemeral.groupSummaryEdit) ephemeral.groupSummaryEdit.dirty = true;
    autoGrowGroupSummary();
  });
  groupSummary.addEventListener('change', commitGroupSummary);
  groupSummary.addEventListener('focusout', commitGroupSummary);
  groupSummary.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      groupSummary.blur();
    }
    if (event.key === 'Escape' && ephemeral.groupSummaryEdit) {
      event.preventDefault();
      groupSummary.value = ephemeral.groupSummaryEdit.value;
      ephemeral.groupSummaryEdit = null;
      autoGrowGroupSummary();
      groupSummary.blur();
      showToast('修改已取消');
    }
  });

  $('#newTaskBtn').addEventListener('click', openTaskDialog);
  $('#newGroupBtn').addEventListener('click', openGroupDialog);
  $('#resetDemo').addEventListener('click', resetDemo);
  exportPdfBtn.addEventListener('click', exportBoardPdf);
  sharedRetryBtn.addEventListener('click', () => sharedRetry(true));
  window.addEventListener('beforeprint', renderPrintReport);

  menuBtn.addEventListener('click', () => {
    if (document.body.classList.contains('rail-open')) closeRail();
    else openRail();
  });
  railClose.addEventListener('click', () => closeRail());
  railScrim.addEventListener('click', () => closeRail());
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!navMenu.hidden) {
      closeNavMenu();
      return;
    }
    if (document.body.classList.contains('rail-open')) closeRail();
  });

  $$('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => button.closest('dialog').close());
  });
  [nodeDialog, taskDialog, renameTaskDialog, groupDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  $('#nodeTask').addEventListener('change', () => {
    const task = getGroup().tasks.find((item) => item.id === $('#nodeTask').value);
    populateNodeAfterOptions(task, '');
  });
  $('#nodeForm').addEventListener('submit', handleNodeSubmit);
  $('#taskForm').addEventListener('submit', handleTaskSubmit);
  $('#renameTaskForm').addEventListener('submit', handleRenameTaskSubmit);
  $('#groupForm').addEventListener('submit', handleGroupSubmit);
  renameTaskDialog.addEventListener('close', () => {
    const target = ephemeral.renameTaskTarget;
    ephemeral.renameTaskTarget = null;
    if (!target) return;
    requestAnimationFrame(() => {
      const navTask = document.querySelector(`.nav-task[data-nav-task-id="${cssEscape(target.taskId)}"]`);
      if (navTask && navTask.isConnected) navTask.focus({ preventScroll: true });
    });
  });
  $('#nodeTitle').addEventListener('input', () => {
    if (!$('#nodeTitleError').hidden) {
      $('#nodeTitleError').hidden = true;
      $('#nodeTitle').removeAttribute('aria-invalid');
    }
  });
  $('#taskName').addEventListener('input', () => {
    if (!$('#taskNameError').hidden) {
      $('#taskNameError').hidden = true;
      $('#taskName').removeAttribute('aria-invalid');
    }
  });
  $('#renameTaskName').addEventListener('input', () => {
    if (!$('#renameTaskNameError').hidden) {
      clearRenameTaskErrors();
    }
  });
  $('#groupName').addEventListener('input', () => {
    if (!$('#groupNameError').hidden) {
      $('#groupNameError').hidden = true;
      $('#groupName').removeAttribute('aria-invalid');
    }
  });

  window.addEventListener('resize', () => {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      const narrow = isNarrow();
      syncRailMode();
      if (narrow !== lastNarrowMode) {
        lastNarrowMode = narrow;
        renderAll();
      } else {
        drawEdges();
        autoGrowDetailDesc();
        autoGrowDetailLinks();
        autoGrowGroupSummary();
        updateLinearScrollUi();
      }
    });
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      scheduleEdges();
      autoGrowGroupSummary();
    });
  }

  /* ---------- Boot ---------- */
  syncRailMode();
  renderAll();
  initSharedMode();
})();
