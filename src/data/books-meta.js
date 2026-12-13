// 元数据数组（不含 content / report）。加一本书只需在此加一个对象，
// 并在 src/data/notes/<id>.js（读书笔记）与 src/data/reports/<id>.js（营销·销售研报）补上对应分片即可。
// books.js 负责把三者合并导出，视图层无需改动。

export const metaArray = [
  {
    id: 'tech-product-marketing',
    title: '科技产品营销基本法',
    author: '玛蒂娜·劳琴科（Martina Lauchengco）',
    subtitle: '营销·销售管理视角导读',
    category: '营销销售',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['产品营销', 'GTM', '定位', 'Message House', '价值销售', 'SaaS'],
    rating: 5.0,
    cover: '#1A2B45',
    intro: '硅谷产品集团里程碑式著作，首次系统定义"产品营销"职能。从营销战略与销售管理视角拆解四大角色与七大战略工具，教你如何把技术语言翻译为客户价值语言、把内容产出转化为赢单率。',
    meta: {
      publisher: '硅谷产品集团（SVPG）',
      role: '营销 / 销售 / 团队管理者',
      date: '2026年7月'
    },
    stats: [
      { num: '4', label: '核心角色' },
      { num: '7', label: '战略工具' },
      { num: '29', label: '全书章节' },
      { num: 'GTM', label: '协同枢纽' }
    ],
    proposition: '构建产品的认知，与构建产品本身同等重要，有时甚至更重要。没有被讲述的价值，就等于不存在。'
  },
  {
    id: 'chip-history',
    title: '芯片简史',
    author: '汪波',
    subtitle: '营销·销售管理视角导读',
    category: '芯片技术产业史',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'marketing'],
    tags: ['芯片', '产业史', '创新', '摩尔定律', '技术趋势', '生态营销'],
    rating: 4.9,
    cover: '#7A2E2E',
    intro: '从晶体管到 AI 芯片，60 年创新史的因果逻辑。以营销战略与长周期关系销售视角，提供一套用"产业叙事"建立专业信任、用生态整合拿下硬科技大单的方法论。',
    meta: {
      publisher: '湛庐文化',
      role: '营销 / 销售 / 团队管理者',
      date: '2026年6月'
    },
    stats: [
      { num: '60年', label: '创新史' },
      { num: '3', label: '范式转移' },
      { num: '1', label: '摩尔定律' }
    ],
    proposition: '创新即叛逆。摩尔定律与其说是物理定律，不如说是整个行业共同相信的"信心定律"。'
  },
  {
    id: 'zero-trust',
    title: '零信任网络',
    author: '埃文·吉尔曼 / 道格·巴斯',
    subtitle: '营销·销售管理视角导读',
    category: '网络安全零信任',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'marketing'],
    tags: ['网络安全', '零信任', '等保', '合规营销', 'CISO销售', '价值销售'],
    rating: 4.8,
    cover: '#1F4D3A',
    intro: '从边界安全到身份驱动的安全范式革命。从合规营销与 CISO 决策链销售视角，提供零信任方案销售的完整工具箱：信任模型诊断、阶段化落地、ROI 测算与异议处理。',
    meta: {
      publisher: "O'Reilly / 人民邮电出版社",
      role: '营销 / 销售 / 团队管理者',
      date: '2026年6月'
    },
    stats: [
      { num: '4', label: '信任支柱' },
      { num: '0', label: '隐式信任' },
      { num: '246%', label: '三年ROI' }
    ],
    proposition: '网络安全不再是关于"边界内可信"，而是"永不信任，始终验证"——信任是一个动态计算的结果，不是一个静态的位置属性。'
  },
  {
    id: 'singularity-nearer',
    title: '奇点更近',
    author: '雷·库兹韦尔',
    subtitle: '营销·销售管理视角导读',
    category: 'AI未来技术战略',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'marketing'],
    tags: ['AI', '指数思维', '未来', 'AI赋能销售', '价值销售', '技术管理'],
    rating: 4.9,
    cover: '#3A2C5E',
    intro: '从加速回报定律到人机融合奇点。以指数思维营销与 AI 赋能销售组织视角，拆解如何把"未来来得更快"转化为客户紧迫感，并把 AI 变成销售团队的人均产能放大器。',
    meta: {
      publisher: '中信出版集团',
      role: '营销 / 销售 / 团队管理者',
      date: '2026年5月'
    },
    stats: [
      { num: '6', label: '进化纪元' },
      { num: 'GNR', label: '三大技术' },
      { num: '指数', label: '思维内核' }
    ],
    proposition: '技术能力呈指数增长，而人的直觉是线性的——绝大多数战略误判，都源于用线性思维预测指数现实。'
  },
  {
    id: 'industry-research',
    title: '如何快速了解一个行业',
    author: '肖璟',
    subtitle: '营销·销售管理视角导读',
    category: '方法论思维',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'marketing'],
    tags: ['行业研究', '麦肯锡', '生命周期营销', '顾问式销售', '售前', '内容营销'],
    rating: 4.8,
    cover: '#B5651D',
    intro: '产业生命周期 + 七大分析维度 + 麦肯锡资讯料理法。以"行业洞察即营销弹药"和"以专业建立销售信任"视角，把研究方法论落成可复用的获客与成交工具箱。',
    meta: {
      publisher: '中信出版集团',
      role: '营销 / 销售 / 团队管理者',
      date: '2026年5月'
    },
    stats: [
      { num: '7', label: '分析维度' },
      { num: '1', label: '生命周期' },
      { num: 'MECE', label: '研究纪律' }
    ],
    proposition: '看懂一个行业，不是记事实，而是掌握一套"抽丝剥茧"的分析框架，并能复用到任何陌生领域。'
  },
  {
    id: 'salesforce-legend',
    title: 'Salesforce传奇',
    author: '马克·贝尼奥夫',
    subtitle: '营销·销售管理视角导读',
    category: 'SaaS商业方法论',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'mindset'],
    tags: ['SaaS', '订阅营销', '客户成功', 'NRR', '价值销售', '平台化'],
    rating: 5.0,
    cover: '#0E6BA8',
    intro: '从"No Software"宣言到千亿美元帝国。以订阅制营销与客户成功型销售视角，拆解 ToB SaaS 如何把"卖软件"升级为"卖持续兑现的客户成功"，并用 NRR 重构增长引擎。',
    meta: {
      publisher: '中信出版集团',
      role: '营销 / 销售 / 团队管理者',
      date: '2026年4月'
    },
    stats: [
      { num: 'No', label: 'Software 宣言' },
      { num: '多租户', label: '架构基石' },
      { num: 'NRR', label: '增长引擎' }
    ],
    proposition: 'SaaS 卖的不是软件，而是持续兑现的"客户成功"——收入来自续费，而非一次性 license。'
  },
  {
    id: 'cloud-primer',
    title: '云计算通俗讲义',
    author: '王良明',
    subtitle: '营销·销售管理视角导读',
    category: '云计算入门经典',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'marketing'],
    tags: ['云计算', '类比营销', '分层方案', '责任共担', 'OPEX', '售前'],
    rating: 4.8,
    cover: '#2C7A7B',
    intro: '用通俗类比把云计算讲透。以类比营销与分层方案销售视角，提供一套"把技术翻译成客户语言"的方法论：用生活类比破冰、按客户规模匹配 IaaS/PaaS/SaaS、用责任共担降低决策焦虑。',
    meta: {
      publisher: '人民邮电出版社',
      role: '营销 / 销售 / 团队管理者',
      date: '2026年4月'
    },
    stats: [
      { num: '3', label: '服务模型' },
      { num: 'N', label: '经典类比' },
      { num: 'OPEX', label: '财务优势' }
    ],
    proposition: '云计算的本质，是"把复杂留给自己，把简单交给客户"——抽象层不断上移的历史。'
  }
  ,
  {
    id: 'cognitive-awakening',
    title: '认知觉醒',
    author: '周岭',
    subtitle: '管理自我升级视角导读',
    category: '认知与自我管理',
    track: 'mindset',
    relatedTracks: ['mindset', 'leadership', 'sales-craft'],
    tags: ['认知', '元认知', '自我管理', '专注力', '习惯', '复利', '团队觉醒'],
    rating: 4.9,
    cover: '#2E5A7A',
    intro: '一部可穿透时间的个人成长方法论，被读者称为"大脑使用说明书"。以管理者 / 销售 leader 的自我升级视角重读：三重大脑解释拖延天性，元认知给出思维停顿点，舒适区边缘与清晰力落成带团队的具体动作。',
    meta: {
      publisher: '人民邮电出版社',
      role: '管理者 / 销售 leader / 自我成长者',
      date: '2026年7月'
    },
    stats: [
      { num: '3', label: '重大脑' },
      { num: '5', label: '人生五件套' },
      { num: '1', label: '元认知' }
    ],
    proposition: '认知决定选择，选择决定命运。一流的生活不是富有，而是觉知。'
  }
  ,
  {
    id: 'danaher-model',
    title: '丹纳赫模式',
    author: '丹纳赫公开资料 + 管理学界研究综编',
    subtitle: '经营系统视角导读',
    category: '经营系统与持续增长',
    track: 'strategy',
    relatedTracks: ['strategy', 'leadership', 'marketing'],
    tags: ['DBS', '精益', '并购整合', '运营系统', '领导力', '持续增长', '管理操作系统'],
    rating: 4.9,
    cover: '#8C3B3B',
    intro: '40 年 600+ 次并购、市值 2000 亿美元的"并购之王"。核心不是资本，而是一套 DBS 经营操作系统：把经验驱动转为系统驱动，让一群普通人打出一流业绩。从营销 / 销售 / 团队三视角拆成可落地的管理工具箱。',
    meta: {
      publisher: '丹纳赫官网 / 中外管理 / 金科之家 等公开研究',
      role: '管理者 / 业务负责人 / 创业者',
      date: '2026年7月'
    },
    stats: [
      { num: '600+', label: '次并购' },
      { num: 'DBS', label: '经营系统' },
      { num: '4P', label: '管理闭环' }
    ],
    proposition: '我们不是在管理一家公司，而是在培育一种能力。',
    cases: [
      {
        title: '优化一线销售团队客户经营效率',
        scene: '丹纳赫旗下某生命科学子公司，一线销售约 40 人，覆盖数百家医院与科研机构；产品组合宽、客户决策链长。销售各自为政，客户信息散落在个人微信与 Excel，重复拜访与漏跟并存，新人无老人带就开不了单。',
        conflict: '问题不是"不够努力"，而是经营动作没有标准化：① 客户分级靠感觉，高价值客户被平均分配；② 拜访记录不沉淀，丢单后无人复盘；③ 周会只报数字、不暴露卡点；④ 新人成长慢，3 个月开不了单就流失。',
        action: '用 DBS 把客户经营流程化：客户价值定义（CVD）按"战略价值 × 合作深度"矩阵把客户分 A/B/C 级，A 类由资深销售 + 应用专家双人护航、资源倾斜；导入"客户经营看板"（线索→商机→验证→复购四阶段），每次拜访后 5 分钟录入关键动作与下一步，沉淀为组织资产；晨会 15 分钟只暴露卡点、周五用 A3 复盘一张败因卡，下周一即改；新人前 100 天按"跟访→首通→方案→小单"四里程碑推进，主管用元认知克制"自己上手"；北极星指标从单纯新签改为"客户复购率 + 单客户产出"。',
        outcome: '6 个月内 A 类客户覆盖完整度从 62% 升到 94%，单客户年均产出 +27%，新人 90 天开单率从 35% 提到 78%；周会从"报喜"变"报忧即解决"，销售管理者从救火转为教练。'
      }
    ]
  },
  {
    "id": "rc01",
    "rating": 4.5,
    "title": "挑战式销售：引爆第四次销售革命",
    "author": "马修·狄克逊 / 布伦特·亚当森",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#1A2B45",
    "intro": "提出\"教导—定制—掌控\"的挑战式销售法，用洞察重构客户认知。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc02",
    "rating": 4.6,
    "title": "硅谷蓝图",
    "author": "雅各·范德库伊 / 费尔南多·皮萨罗",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "选读",
      "销售"
    ],
    "cover": "#7A2E2E",
    "intro": "系统拆解 SaaS 销售体系搭建路径，从客户细分到流程标准化。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc03",
    "rating": 4.7,
    "title": "绝不推销",
    "author": "[美]汤姆·麦克马金 / 雅各布·帕克斯 著 / 欧阳小珍等 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "选读",
      "销售"
    ],
    "cover": "#1F4D3A",
    "intro": "主张以吸引与信任替代硬推销，用内容与口碑自然获客。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc04",
    "title": "桑德拉销售原则",
    "author": "大卫·桑德拉 等",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#3A2C5E",
    "intro": "相信销售技能培养和行为模式的改变不是靠一两次的“短期刺激”形成的，而是通过“态度-行…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "相信销售技能培养和行为模式的改变不是靠一两次的“短期刺激”形成的，而是通过“态度-行为-技巧”（成功金三角）均衡发展，依靠不断的强化训练和持续改进而形成的。本书提炼49条，令人难忘的原则，这些原则坦率、有趣，而且容易使用。",
    "rating": 4.6
  },
  {
    "id": "rc05",
    "rating": 4.9,
    "title": "销售组织的数字化转型宝典",
    "author": "代爱军",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#B5651D",
    "intro": "传统销售组织存在客户拓展困难（新客户拓展乏力，老客户无人看护），只看生意，看不清抓不…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "传统销售组织存在客户拓展困难（新客户拓展乏力，老客户无人看护），只看生意，看不清抓不住客户，销售过程看不清楚（一线销售和管理者每天都很忙，但不知道在忙啥，销售每天都在见客户，但不知道见了谁，效果怎么样，管理者经常开会，但流于形式，问题得不到解决，管理者只看结果不关注过程，管理者凭直觉做事，管理方式高度个性化）。"
  },
  {
    "id": "rc06",
    "rating": 4.3,
    "title": "销售管理",
    "author": "[美]博恩·崔西 著 / 赵倩 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#0E6BA8",
    "intro": "清楚销售主管角色，提高销售工作效率。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "清楚销售主管角色，提高销售工作效率。"
  },
  {
    "id": "rc07",
    "rating": 4.4,
    "title": "价值竞争",
    "author": "付遥",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#2C7A7B",
    "intro": "这本书提出了价值竞争——以客户为中心的销售方法论，并分别针对客户管理和孵化、建立信任…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "这本书提出了价值竞争——以客户为中心的销售方法论，并分别针对客户管理和孵化、建立信任、激发需求、促成立项、建立购买标准、屏蔽对手、成交、管理期望、收款、销售指挥体系、赋能等12个方面提出了一揽子的解决方案。"
  },
  {
    "id": "rc08",
    "rating": 4.5,
    "title": "销售加速公式：如何实现从0到1亿美元的火箭式增长",
    "author": "[美]马克·罗伯格 著 / 高成资本 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#8C3B3B",
    "intro": "给出从 0 到 1 亿美元营收可复制的增长公式与组织打法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc09",
    "rating": 4.6,
    "title": "客户关系管理：战略框架",
    "author": "[美]邓·皮泊斯 / 马沙·容格斯 著 / 郑志凌等 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "account",
    "relatedTracks": [
      "account",
      "sales-craft",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#2E5A7A",
    "intro": "提供 CRM 战略框架，把客户经营从工具层面拉回战略层面。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc10",
    "rating": 4.5,
    "title": "B2B销售原理与实践",
    "author": "张烈生",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#5A3E2B",
    "intro": "系统讲透 B2B 销售底层原理与一线实操方法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc11",
    "rating": 4.6,
    "title": "带出销售冠军",
    "author": "[美]基思·罗森 著 / 张瀚文 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#4A235A",
    "intro": "聚焦销售管理者如何选拔、培养并带出冠军团队。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc12",
    "rating": 4.7,
    "title": "用管理驱动销售",
    "author": "孙宏伟",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#1E5631",
    "intro": "强调以目标/过程/激励体系而非个人英雄驱动业绩。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc13",
    "rating": 4.8,
    "title": "新销售手册：数字化时代的销售革命",
    "author": "迈克·温伯格（Mike Weinberg）",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#6B2737",
    "intro": "阐述数字化时代销售逻辑与打法的系统性重构。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc14",
    "rating": 4.9,
    "title": "数字化销售：数字时代的销售艺术",
    "author": "贾斯汀·迈克尔（Justin Michael）、托尼·J·休斯（Tony J. Hughes）",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#274472",
    "intro": "讲解数据与技术驱动下的数字销售艺术与实务。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc15",
    "rating": 4.3,
    "title": "销售与销售管理",
    "author": "Jobber & Lancaster《Selling and Sales Management》第10版 / 李先国 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#3B5E2B",
    "intro": "覆盖销售个人技法到团队管理的完整知识地图。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc16",
    "rating": 4.4,
    "title": "大客户管理流程与实务",
    "author": "沈阿强 / 陈洁 / 秦娟",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "account",
    "relatedTracks": [
      "account",
      "sales-craft",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#7A4B00",
    "intro": "拆解大客户（KA）管理标准流程与关键动作。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc17",
    "rating": 4.5,
    "title": "销售人力资源管理-如何选育用留销售人才",
    "author": "[美]赫伯·戈瑞伯格 等 著 / 曹淮扬等 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#2B4C5E",
    "intro": "专讲销售团队\"选、育、用、留\"的人才管理实务。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc18",
    "rating": 4.6,
    "title": "信任五环",
    "author": "夏凯",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#5C2B4D",
    "intro": "以\"拜访是一门技术\"为主线，拆解建立客户信任的五环方法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc19",
    "rating": 4.7,
    "title": "值得信赖的顾问",
    "author": "戴维·梅斯特 / 查尔斯·格林 / 罗伯特·加夫",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#3E4A2B",
    "intro": "讲专业顾问如何以可信赖姿态赢得客户长期信赖。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc20",
    "rating": 4.6,
    "title": "SPIN销售巨人",
    "author": "尼尔·雷克汉姆",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#4B2E0E",
    "intro": "经典大客户方法论，用四类提问引导客户认知痛点。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc21",
    "rating": 4.7,
    "title": "99%的销售指标都用错了",
    "author": "[美]杰森·乔丹 / 米歇尔·法森那 著 / 毛雪梅 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "sales-craft",
    "relatedTracks": [
      "sales-craft",
      "account",
      "mindset"
    ],
    "tags": [
      "销售",
      "必读",
      "销售"
    ],
    "cover": "#1A2B45",
    "intro": "直指销售考核指标常见误区，给出科学指标设计方法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc22",
    "rating": 4.8,
    "title": "客户天才：如何成为高增长的客户型企业",
    "author": "[英]彼得·菲斯克 著 / 杨瑛 译",
    "subtitle": "销售实战荐读",
    "category": "销售",
    "track": "account",
    "relatedTracks": [
      "account",
      "sales-craft",
      "mindset"
    ],
    "tags": [
      "销售",
      "选读",
      "销售"
    ],
    "cover": "#7A2E2E",
    "intro": "通过剖析50家世界顶级客户型企业案例，从客户愿景、战略等10个维度，为企业提供了从客…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "销售 / 销售管理者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "销售",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "通过剖析 50 家世界顶级客户型企业案例，从客户愿景、战略等 10 个维度，为企业提供了从客户视角出发实现高增长的理论与实践指导的市场营销及客户管理领域的书籍。"
  },
  {
    "id": "rc23",
    "rating": 4.9,
    "title": "营销革命5.0",
    "author": "菲利普·科特勒 等",
    "subtitle": "营销战略荐读",
    "category": "营销",
    "track": "marketing",
    "relatedTracks": [
      "marketing",
      "strategy",
      "sales-craft"
    ],
    "tags": [
      "营销",
      "必读",
      "营销"
    ],
    "cover": "#1F4D3A",
    "intro": "数智化重新定义了顾客和企业的连接方式，以及企业为顾客创造价值的模式和空间，它成为战略…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "营销 / 市场",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "营销",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "数智化重新定义了顾客和企业的连接方式，以及企业为顾客创造价值的模式和空间，它成为战略优势的新来源。"
  },
  {
    "id": "rc24",
    "title": "营销渠道-管理的视野",
    "author": "[美]伯特·罗森布洛姆 著 / 宋华等 译",
    "subtitle": "营销战略荐读",
    "category": "营销",
    "track": "marketing",
    "relatedTracks": [
      "marketing",
      "strategy",
      "sales-craft"
    ],
    "tags": [
      "营销",
      "选读",
      "营销"
    ],
    "cover": "#3A2C5E",
    "intro": "聚焦渠道战略设计与实战应用，《营销渠道-管理的视野》以体系化方法论+行业案例解析，可…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "营销 / 市场",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "营销",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "聚焦渠道战略设计与实战应用，《营销渠道-管理的视野》以体系化方法论+行业案例解析，可以助力团队共学共进，掌握渠道动态管理核心逻辑",
    "rating": 4.7
  },
  {
    "id": "rc25",
    "rating": 4.4,
    "title": "场景革命",
    "author": "吴声",
    "subtitle": "营销战略荐读",
    "category": "营销",
    "track": "marketing",
    "relatedTracks": [
      "marketing",
      "strategy",
      "sales-craft"
    ],
    "tags": [
      "营销",
      "选读",
      "营销"
    ],
    "cover": "#B5651D",
    "intro": "提出\"产品解决功能、场景解决意义\"的新营销逻辑。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "营销 / 市场",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "营销",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc26",
    "rating": 4.5,
    "title": "科学营销",
    "author": "郑毓煌",
    "subtitle": "营销战略荐读",
    "category": "营销",
    "track": "marketing",
    "relatedTracks": [
      "marketing",
      "strategy",
      "sales-craft"
    ],
    "tags": [
      "营销",
      "选读",
      "营销"
    ],
    "cover": "#0E6BA8",
    "intro": "这本书较为基础，但对营销本质进行了深刻的讲述，给我印象比较深的是对之前我们接触的较多…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "营销 / 市场",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "营销",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "这本书较为基础，但对营销本质进行了深刻的讲述，给我印象比较深的是对之前我们接触的较多商业分析模型的使用进行了深入浅出的讲解，比如宏观环境分析PEST模型、行业进入分析BCG矩阵、行业现状分析波特五力模型和4C模型，然后附以大量案例进行细致说明，值得我们在市场营销中加以运用。"
  },
  {
    "id": "rc27",
    "rating": 4.6,
    "title": "真体验",
    "author": "[美]乔恩·皮科特 著 / 马俊斌 译",
    "subtitle": "营销战略荐读",
    "category": "营销",
    "track": "marketing",
    "relatedTracks": [
      "marketing",
      "strategy",
      "sales-craft"
    ],
    "tags": [
      "营销",
      "选读",
      "营销"
    ],
    "cover": "#2C7A7B",
    "intro": "讲体验经济下如何用真实体验撬动用户增长与口碑。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "营销 / 市场",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "营销",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc28",
    "rating": 4.7,
    "title": "SIVA范式-搜索引擎触发的营销革命",
    "author": "罗伯特·劳特朋 等",
    "subtitle": "营销战略荐读",
    "category": "营销",
    "track": "marketing",
    "relatedTracks": [
      "marketing",
      "strategy",
      "sales-craft"
    ],
    "tags": [
      "营销",
      "必读",
      "营销"
    ],
    "cover": "#8C3B3B",
    "intro": "以 SIVA 替代 4P，重构搜索时代的营销沟通范式。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "营销 / 市场",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "营销",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc29",
    "rating": 4.8,
    "title": "不失礼！送礼的艺术",
    "author": "代莹莹",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "选读",
      "个人成长"
    ],
    "cover": "#2E5A7A",
    "intro": "讲透商务与生活场景下的送礼礼仪与分寸感。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc30",
    "rating": 4.7,
    "title": "思考，快与慢",
    "author": "丹尼尔·卡尼曼",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "选读",
      "个人成长"
    ],
    "cover": "#5A3E2B",
    "intro": "卡尼曼揭示直觉与理性两套思维系统及决策偏差。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc31",
    "rating": 4.8,
    "title": "纳瓦尔宝典",
    "author": "埃里克·乔根森 编 / 纳瓦尔·拉维坎特",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "选读",
      "个人成长"
    ],
    "cover": "#4A235A",
    "intro": "汇总财富与幸福的可复制原则（杠杆/专长/复利）。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc32",
    "rating": 4.9,
    "title": "学会提问",
    "author": "尼尔·布朗 / 斯图尔特·基利",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "必读",
      "个人成长"
    ],
    "cover": "#1E5631",
    "intro": "训练批判性思维与精准提问，避免被带节奏。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc33",
    "rating": 4.3,
    "title": "从内耗到心流",
    "author": "杨鸣",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "选读",
      "个人成长"
    ],
    "cover": "#6B2737",
    "intro": "拆解精神内耗成因，给出进入专注心流的方法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc34",
    "rating": 4.4,
    "title": "原子习惯",
    "author": "詹姆斯·克利尔",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "必读",
      "个人成长"
    ],
    "cover": "#274472",
    "intro": "用\"微小习惯×系统\"实现持续自我提升的四步法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc35",
    "rating": 4.5,
    "title": "能力陷阱",
    "author": "埃米尼亚·伊巴拉",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "必读",
      "个人成长"
    ],
    "cover": "#3B5E2B",
    "intro": "指出\"做得越好越被困原角色\"，教你先行动再突破。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc36",
    "rating": 4.6,
    "title": "影响力",
    "author": "罗伯特·西奥迪尼",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "必读",
      "个人成长"
    ],
    "cover": "#7A4B00",
    "intro": "西奥迪尼揭秘说服与影响力的六大心理学原则。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc37",
    "rating": 4.7,
    "title": "策略思维-商界、政界及日常生活中的策略竞争",
    "author": "阿维纳什·迪克西特 / 巴里·奈尔伯夫",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "必读",
      "个人成长"
    ],
    "cover": "#2B4C5E",
    "intro": "用博弈论讲清商界与日常中的策略竞争与决策。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc38",
    "rating": 4.8,
    "title": "同理心，做个让人舒服的共情高手",
    "author": "[美]辛迪·戴尔 著 / 镜如 译",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "account",
    "relatedTracks": [
      "account",
      "sales-craft",
      "mindset"
    ],
    "tags": [
      "个人成长",
      "必读",
      "个人成长"
    ],
    "cover": "#5C2B4D",
    "intro": "训练共情能力，成为让人舒服的沟通者。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc39",
    "rating": 4.9,
    "title": "不抱怨的世界",
    "author": "威尔·鲍温",
    "subtitle": "个人成长荐读",
    "category": "个人成长",
    "track": "mindset",
    "relatedTracks": [
      "mindset",
      "leadership",
      "sales-craft"
    ],
    "tags": [
      "个人成长",
      "必读",
      "个人成长"
    ],
    "cover": "#3E4A2B",
    "intro": "用\"21天不抱怨\"实践，培养积极心智习惯。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "个人成长",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc40",
    "title": "做难而正确的事",
    "author": "[以]尤里·莱文 著 / 桂曙光等 译",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "必读",
      "管理·经营"
    ],
    "cover": "#4B2E0E",
    "intro": "生意的本质是通过解决别人的问题获利，要么找到市场产品契合点，要么死掉，越是活的艰难，…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "生意的本质是通过解决别人的问题获利，要么找到市场产品契合点，要么死掉，越是活的艰难，越要始终坚持。",
    "rating": 4.5
  },
  {
    "id": "rc41",
    "title": "流程即组织力",
    "author": "杨勇",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#1A2B45",
    "intro": "本书，是用50多个案例来阐述流程建设的九大要素，八大误区，是一本流程建设的工具书。涉…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "本书，是用50多个案例来阐述流程建设的九大要素，八大误区，是一本流程建设的工具书。涉及流程定位，流程规划，流程建恶化，流程推行，流程运营和流程优化的具体案例和方法。主要观点是，流程是产品和服务所走过的路径的显化，也是价值创造诸要素在业务活动中所贡献的价值在特定规则下有秩序的流动。",
    "rating": 4.6
  },
  {
    "id": "rc42",
    "rating": 4.3,
    "title": "腾讯增效密码",
    "author": "况阳",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#7A2E2E",
    "intro": "拆解腾讯在组织效率与成本管理上的实践方法论。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc43",
    "title": "华为变革法",
    "author": "毛万金",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#1F4D3A",
    "intro": "华为变革项目管理办公室主任毛万金写的。管理进步的根本是持续有效的变革。结合变革之心的…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "华为变革项目管理办公室主任毛万金写的。管理进步的根本是持续有效的变革。结合变革之心的八步法，提出“你是火炬手·变革领导力”模型。",
    "rating": 4.7
  },
  {
    "id": "rc44",
    "rating": 4.5,
    "title": "高分经理人：如何成为专业的管理者",
    "author": "张烈生",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "必读",
      "管理·经营"
    ],
    "cover": "#3A2C5E",
    "intro": "系统讲管理者从骨干到 leader 的专业化角色与方法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc45",
    "title": "苦难英雄任正非",
    "author": "王育琨",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#B5651D",
    "intro": "也算是任正非的传记，可以看华为发展的脉络和企业经营哲学，从中获取自己所需的观点",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "也算是任正非的传记，可以看华为发展的脉络和企业经营哲学，从中获取自己所需的观点",
    "rating": 4.8
  },
  {
    "id": "rc46",
    "rating": 4.7,
    "title": "高效能招聘",
    "author": "戴维・E. 佩里（David E. Perry）、马克・J. 哈鲁斯卡（Mark J. Haluska）",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#0E6BA8",
    "intro": "讲科学招聘与人才甄选，降低错配、提升组织效能。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc47",
    "rating": 4.8,
    "title": "赢利",
    "author": "李践",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "strategy",
    "relatedTracks": [
      "strategy",
      "leadership",
      "marketing"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#2C7A7B",
    "intro": "系统讲企业盈利的底层逻辑与经营抓手。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc48",
    "rating": 4.9,
    "title": "思科实访录(从创新到运营)",
    "author": "董小英 / 周佳利 / 余艳",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "strategy",
    "relatedTracks": [
      "strategy",
      "leadership",
      "marketing"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#8C3B3B",
    "intro": "思科的创新是活跃的——行业内的每一次变革它好像都能提前洞悉。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "思科的创新是活跃的——行业内的每一次变革它好像都能提前洞悉。"
  },
  {
    "id": "rc49",
    "rating": 4.3,
    "title": "价值驱动增长",
    "author": "陶鑫亚 / 高燕",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "marketing",
    "relatedTracks": [
      "marketing",
      "strategy",
      "sales-craft"
    ],
    "tags": [
      "经营管理",
      "必读",
      "管理·经营"
    ],
    "cover": "#2E5A7A",
    "intro": "讲以客户价值为核心的可持续增长路径。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc50",
    "rating": 4.9,
    "title": "战略7力",
    "author": "汉密尔顿·赫尔默",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "strategy",
    "relatedTracks": [
      "strategy",
      "leadership",
      "marketing"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#5A3E2B",
    "intro": "提炼支撑长期优势的七种\"力量\"（护城河）战略框架。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc51",
    "rating": 4.3,
    "title": "第五项修炼-学习型组织的艺术与实践",
    "author": "彼得·圣吉",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#4A235A",
    "intro": "是一本兼具理论深度和实践价值的经典管理书籍。它不仅能够帮助管理者提升个人能力，还能够…",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": "是一本兼具理论深度和实践价值的经典管理书籍。它不仅能够帮助管理者提升个人能力，还能够推动整个组织实现持续改进和卓越发展。无论是企业高管、中层管理者，还是希望提升领导力的职场人士，这本书都值得一读。通过学习和实践书中的理念，企业能够在复杂多变的商业环境中保持竞争力，实现长期成功。"
  },
  {
    "id": "rc52",
    "rating": 4.4,
    "title": "不战而胜：新商业模式下的竞争战略",
    "author": "[日]山田英夫 著 / 范婷婷 译",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "strategy",
    "relatedTracks": [
      "strategy",
      "leadership",
      "marketing"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#1E5631",
    "intro": "讲新商业模式下\"不战而屈人之兵\"的竞争战略。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc53",
    "rating": 4.5,
    "title": "专业团队的管理",
    "author": "[美]帕特里克·兰西奥尼 著 / 林屾 译",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#6B2737",
    "intro": "讲如何管理知识型/专业型团队并激发其效能。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc54",
    "rating": 4.6,
    "title": "Google 未来之镜",
    "author": "托马斯·舒尔茨",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "strategy",
    "relatedTracks": [
      "strategy",
      "leadership",
      "marketing"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#274472",
    "intro": "透视 Google 对未来技术与社会的前沿判断。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc55",
    "rating": 4.7,
    "title": "为什么10倍增长比2倍增长更容易",
    "author": "[美]丹·沙利文 / 本杰明·哈迪 著 / 白瑞霞 译",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "strategy",
    "relatedTracks": [
      "strategy",
      "leadership",
      "marketing"
    ],
    "tags": [
      "经营管理",
      "选读",
      "管理·经营"
    ],
    "cover": "#3B5E2B",
    "intro": "用 10x 思维突破线性增长，重构目标与打法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "选读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "选读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc56",
    "rating": 4.8,
    "title": "向管理要绩效",
    "author": "赵国军",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "leadership",
    "relatedTracks": [
      "leadership",
      "strategy",
      "mindset"
    ],
    "tags": [
      "经营管理",
      "必读",
      "管理·经营"
    ],
    "cover": "#7A4B00",
    "intro": "讲以管理体系驱动组织绩效提升的实务方法。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },
  {
    "id": "rc57",
    "rating": 4.8,
    "title": "好战略，坏战略",
    "author": "理查德·鲁梅尔特（Richard P. Rumelt）",
    "subtitle": "经营管理荐读",
    "category": "管理·经营",
    "track": "strategy",
    "relatedTracks": [
      "strategy",
      "leadership",
      "marketing"
    ],
    "tags": [
      "战略",
      "必读",
      "管理·经营"
    ],
    "cover": "#2C3E50",
    "intro": "把「战略」从口号还原成手艺：好战略 = 诊断 + 指导方针 + 连贯性行动，附坏战略四特征通缉令与九种力量之源。",
    "meta": {
      "publisher": "读书会推荐",
      "role": "管理者 / 自我成长者",
      "date": "2026年7月"
    },
    "stats": [
      {
        "num": "必读",
        "label": "优先级"
      },
      {
        "num": "管理·经营",
        "label": "主题"
      }
    ],
    "priority": "必读",
    "feishuUrl": "https://docs.feishu.cn/wiki/NXugwoogti82gtkFNzTcGCgcn9f",
    "reason": ""
  },

  // —— 阿吉里斯《Theory in Practice》原典 + 两中文译本（同一著作 series: 'tip'）——
  {
    id: 'tip',
    title: 'Theory in Practice：提高专业效能',
    author: '克里斯·阿吉里斯（Chris Argyris）/ 唐纳德·舍恩（Donald A. Schön）',
    subtitle: '组织学习·行动科学视角导读',
    category: '组织学习',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    series: 'tip',
    tags: ['宣称理论', '使用理论', '双环学习', 'Model I/II', '行动科学', '组织学习', '知行合一'],
    rating: 5.0,
    cover: '#2A3B5C',
    intro: '行动科学奠基之作。首次明确区分「宣称理论（espoused theory，你说的）」与「使用理论（theory-in-use，你实际做的）」，并提出 Model I / Model II 与双环学习。它是「知易行难」这一现象的底层解释，也是知行商学「知→行」命名的思想源头。',
    meta: {
      publisher: 'Jossey-Bass（1974 初版）',
      role: '团队管理者 / 高潜人才 / HRD / OD',
      date: '2026年7月'
    },
    stats: [
      { num: '1974', label: '初版年份' },
      { num: '2', label: '核心概念' },
      { num: '3', label: '部分 理论/行动/实践' },
      { num: 'Model I/II', label: '双环学习' }
    ],
    proposition: '真正的学习，是让使用理论（theory-in-use）发生改变——而不只是把宣称理论（espoused theory）说得更漂亮。'
  },
  {
    id: 'tip-cn08',
    title: '实践理论：提高专业效能',
    author: '克里斯·阿吉里斯 / 唐纳德·A.舍恩',
    subtitle: '2008 中文译本 · 译本导读',
    category: '组织学习',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    series: 'tip',
    editionOf: 'tip',
    tags: ['宣称理论', '使用理论', '行动科学经典译丛', '译本', '专业效能'],
    rating: 4.9,
    cover: '#5C2A3B',
    intro: '《Theory in Practice》首个简体中文译本（邢清清、赵宁宁 译，教育科学出版社，收入「行动科学经典译丛」）。术语多作「信奉理论 / 使用理论」，是学术与教育学院系统最常被引用的版本。',
    meta: {
      publisher: '教育科学出版社（2008）· ISBN 978-7-5041-3803-3',
      role: '研究者 / 教育工作者 / 管理者',
      date: '2026年7月'
    },
    stats: [
      { num: '2008', label: '中译初版' },
      { num: '教育科学', label: '出版社' },
      { num: '行动科学', label: '译丛' }
    ],
    proposition: '同一本阿吉里斯，为什么有两个中文书名？这本 2008 译本把它译作「实践理论」，是「行动科学经典译丛」的开路之作。'
  },
  {
    id: 'tip-cn24',
    title: '学习型组织的实践理论',
    author: '克里斯·阿吉里斯 / 唐纳德·舍恩',
    subtitle: '2024 中文新译 · 译本导读',
    category: '组织学习',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    series: 'tip',
    editionOf: 'tip',
    tags: ['宣称理论', '使用理论', '学习型组织', '译本', '双环学习'],
    rating: 4.8,
    cover: '#2A5C47',
    intro: '《Theory in Practice》2024 年新版简体译本（包云波 译，九州出版社）。书名改为更贴近「学习型组织」语境的《学习型组织的实践理论》，术语译法也更靠近圣吉一脉，适合企业读者。',
    meta: {
      publisher: '九州出版社（2024）· ISBN 978-7-5225-2432-0',
      role: '企业管理者 / OD / 团队领导者',
      date: '2026年7月'
    },
    stats: [
      { num: '2024', label: '新版中译' },
      { num: '九州', label: '出版社' },
      { num: '包云波', label: '译者' }
    ],
    proposition: '2024 新版换了个更贴近「学习型组织」的名字，术语也更靠近圣吉一脉——同一著作，两种中文读法。'
  },

  {
    id: 'key-account-management',
    title: '关键客户管理：大客户营销圣经',
    author: '诺埃尔·凯普（Noel Capon）/ 郑毓煌 / 张坚 著，郭武文 译',
    subtitle: '营销·销售管理视角导读',
    category: '大客户销售 · 关键客户管理',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'mindset'],
    tags: ['关键客户', '大客户', 'KAM', '相合性模型', '关键客户经理', '客户组合', '价值销售'],
    rating: 4.9,
    cover: '#2E4A7A',
    intro: '哥伦比亚大学商学院诺埃尔·凯普（被誉为「关键客户之父」）的权威手册。以「关键客户管理相合性模型」为核心，系统回答：如何选关键客户、怎么搭组织与角色、关键客户经理要什么能力、怎么做方案规划与关系经营。80% 收入来自 20% 客户的现实下，这是大客户管理的底层操作系统。',
    meta: {
      publisher: '机械工业出版社（2021）· ISBN 9787111671022',
      role: '大客户销售 / 销售管理者 / 营销负责人',
      date: '2026年7月'
    },
    stats: [
      { num: '4', label: '相合性要素' },
      { num: '10', label: '全书章节' },
      { num: '80/20', label: '客户收入定律' }
    ],
    proposition: '关键客户管理不是「多派几个销售去盯大客户」，而是一套把战略、组织、人和流程咬合起来的「相合性」系统——哪一块松了，大客户都留不住。'
  },
  {
    id: 'strategic-selling',
    title: '战略销售：大客户复杂销售的方法论',
    author: '史蒂夫·赫曼（Stephen E. Heiman）/ 黛安·桑切兹（Diane Sanchez）/ 泰德·图勒（Tad Tuleja） 著',
    subtitle: '复杂大单控单方法论导读',
    category: '大客户销售 · 复杂机会管控',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'account', 'mindset'],
    tags: ['战略销售', '蓝表', '绿表', '四种买家角色', '经济买家', '教练', '复杂销售', '米勒黑曼'],
    rating: 4.8,
    cover: '#1F6F54',
    intro: '米勒·黑曼奠基之作。针对「大单总在最后一刻失控」：复杂销售里同时有经济 / 用户 / 技术 / 教练四种买家、多条决策链，靠感觉 cover 一定会漏人。本书给出蓝表（机会评估）与绿表（覆盖规划）两张标准表单，让复杂机会从凭手感变成按图施工。是政企大客户销售补齐「价值（rc07）/ 关系（rc20 KAM）」之外「过程管控」空白的必装操作系统。',
    meta: {
      publisher: '企业管理出版社（中文版）· 原著名 Strategic Selling',
      role: '大客户销售 / 销售管理者 / 政企大单操盘人',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '种买家角色' },
      { num: '2', label: '张核心表单（蓝/绿）' },
      { num: '4', label: '类响应模式' }
    ],
    proposition: '复杂销售赢不赢，取决于你把结构盲区填满没有——角色漏一个、位置错一档，单子就悬。蓝表绿表不是表格，是让赢单脱离个人天赋、变成组织能力的纪律。'
  }

  , {
    id: 'power-negotiation',
    title: '优势谈判：罗杰·道森的经典谈判术',
    author: '罗杰·道森（Roger Dawson） 著',
    subtitle: '开局 · 中局 · 终局战术导读',
    category: '谈判 · 价格与条款',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'mindset'],
    tags: ['优势谈判', '开局策略', '钳子策略', '谈判让步', '道森', '价格谈判', '条款博弈', '定价书组'],
    rating: 4.6,
    cover: '#B5462E',
    intro: '罗杰·道森把"谈判"从天赋拆成可练习的战术库。核心主张：绝不和对方的第一次开价说 yes、永远让对方先亮底、用"钳子"（"你还得更好些"）锁住让步节奏、用"更高权威"给自己留缓冲、终局再"咬一口"（nibble）多要一点。政企大单常卡在价格与条款，这本书补的是"价值讲完了、怎么把价谈回来"的临门一脚——与《让顾客自己来定价》组成「定价书组」：它管桌面上怎么守住价格，后者管定价机制怎么设计才少给砍价空间；蓝海战略则从战略层帮你跳出价格战。',
    meta: {
      publisher: '重庆出版社（中文版）· 原著名 Secrets of Power Negotiating',
      role: '销售 / 销售管理者 / 商务谈判负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '3', label: '局：开 / 中 / 终' },
      { num: '24', label: '种实用战术' },
      { num: '1', label: '核心：让对方先亮底' }
    ],
    proposition: '谈判不是比谁嗓门大，是比谁更会制造"无法拒绝的台阶"——钳子、更高权威、咬一口，都是把让步变成对方的主动选择。'
  }

  , {
    id: 'principled-negotiation',
    title: '谈判力：哈佛原则谈判法',
    author: '罗杰·费希尔（Roger Fisher）/ 威廉·尤里（William Ury）/ 布鲁斯·巴顿（Bruce Patton） 著',
    subtitle: '原则式谈判四要素导读',
    category: '谈判 · 原则与底层',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'mindset'],
    tags: ['原则谈判', '哈佛', '利益而非立场', 'BATNA', '客观标准', '双赢', 'Getting to Yes'],
    rating: 4.7,
    cover: '#2E5B84',
    intro: '《Getting to Yes》给出了谈判的"原则底层"：把人和事分开、盯利益而非立场、为共同利益发明选项、坚持用客观标准。最关键的底牌是 BATNA（最佳替代方案）——它决定了你敢不敢走、能谈多硬。与《优势谈判》的"战术"形成互补：一本教你怎么"出招"，一本教你怎么"不崩、不陷、不亏"。政企谈判动辄跨年、多角色博弈，原则法比纯技巧更扛得住长期关系。',
    meta: {
      publisher: '中信出版社（中文版）· 原著名 Getting to Yes',
      role: '销售 / 管理者 / 任何需要做协商决策的人',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '大原则' },
      { num: '1', label: '张底牌：BATNA' },
      { num: '3', label: '类风格：温和/强硬/原则' }
    ],
    proposition: '立场之争没有赢家，利益之谈才有出路。BATNA 是你谈判桌上唯一的硬通货——没有它，再好的技巧也是空中楼阁。'
  }

  , {
    id: 'gov-enterprise-sales',
    title: '政企客户实战：政府采购 · 信创 · 招投标',
    author: '综合实操（基于政企销售一线经验与公开采购制度整理）',
    subtitle: '政企 ToG 大客户打法导读',
    category: '政企销售 · ToG 垂直',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'mindset'],
    tags: ['政企销售', '政府采购', '招投标', '信创', '预算制', '决策链', '关系经营', '合规'],
    rating: 4.5,
    cover: '#6B4F8A',
    intro: '政企（ToG）客户和普通 B2B 是两套逻辑：预算制、采购法约束、多部门会签、信创国产化替代趋势、关系经营长周期、招投标合规红线。本书把政企打法按"预算周期→决策链→关系地图→招投标合规→信创切入"串成一条线，是政企 ToG 场景最贴的垂直实操——全站此前政企/ToG 方向 0 覆盖，政企销售的实战刚需正落在此处。',
    meta: {
      publisher: '内部实战整理（一线经验 + 公开制度）',
      role: '政企销售 / 大客户负责人 / 行业负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '步打法主线' },
      { num: 'N', label: '级会签决策链' },
      { num: '1', label: '条红线：合规' }
    ],
    proposition: '政企生意不是"卖得动"，是"进得去、陪得起、合规过"——预算节奏踩不准、关系地图画不全、红线碰一根，前面全白干。'
  },
  {
    id: 'crossing-the-chasm',
    title: '跨越鸿沟',
    author: '杰弗里·摩尔（Geoffrey A. Moore）',
    subtitle: '高科技产品规模化营销导读',
    category: '科技产品营销 · 鸿沟理论',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['鸿沟理论', '技术采纳生命周期', '整体产品', '利基滩头', 'GTM', '规模化', '定位进攻'],
    rating: 4.8,
    cover: '#2E5A4B',
    intro: '高科技营销圣经。它解释了一个诡异死亡：产品在早期尝鲜者圈子里口碑炸裂，一碰主流客户就卖不动——中间横着一条没人预警过的「鸿沟」。本书给出一张「先占利基滩头、用整体产品补齐交付、再横向扩张」的作战图，是科技产品 GTM 与政企 SaaS 规模化的必装操作系统；全站营销赛道此前最薄，本书是补强第一枪。',
    meta: {
      publisher: 'HarperBusiness（简体中文：机械工业出版社）',
      role: '产品营销 / 增长 / 销售 / 团队管理者',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '类采纳群体' },
      { num: '1', label: '道鸿沟' },
      { num: '4', label: '层整体产品' },
      { num: 'D日', label: '滩头战术' }
    ],
    proposition: '高科技产品的规模化，不是卖得更多，而是换一套打法——在利基里用整体产品成为唯一合理选择，鸿沟才过得去。'
  },
  {
    id: 'positioning',
    title: '定位',
    author: '艾·里斯（Al Ries）& 杰克·特劳特（Jack Trout）',
    subtitle: '争夺用户心智的战争导读',
    category: '品牌营销 · 定位理论',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['定位', '心智阶梯', '数一数二', '空位战略', '品牌延伸陷阱', '视觉锤'],
    rating: 4.8,
    cover: '#9A3B3B',
    intro: '定位理论的奠基之作。它把营销的战场从「产品本身」拉到「顾客心智」——赢不是功能最多，而是在某个清晰品类里成为顾客心中的第一选择。本书给出心智阶梯、数一数二法则、领导者/跟进者打法、空位战略与品牌延伸陷阱，是科技产品营销与政企品牌卡位的必读底层；全站营销赛道补强第二枪。',
    meta: {
      publisher: 'McGraw-Hill（简体中文：机械工业出版社）',
      role: '品牌/产品营销/销售/团队管理者',
      date: '2026年8月'
    },
    stats: [
      { num: '1', label: '个心智位置' },
      { num: '5', label: '类群体阶梯' },
      { num: '3', label: '类空位' },
      { num: '1', label: '条延伸红线' }
    ],
    proposition: '营销的终极战场是心智，不是市场——在顾客心里占不住一个清晰位置，再多功能也是噪音。'
  },
  {
    id: 'abm',
    title: 'ABM 账号化营销',
    author: '综合（基于 Bevans & Klein《Account-Based Marketing》公开方法论与 B2B 一线实践整理）',
    subtitle: '政企精准营销导读',
    category: 'B2B 营销 · 账号化增长',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['ABM', 'ICP', 'TAL', '营销销售协同', '1对1个性化', '按账号度量', '政企精准'],
    rating: 4.6,
    cover: '#2F6B5E',
    intro: '账号化营销（Account-Based Marketing）把 B2B 获客逻辑从「广撒网捞线索」翻转成「先锁定高价值目标客户、营销与销售协同对其做 1对1 精准攻势」。本书串起 ICP 理想客户画像、TAL 目标客户清单、smarketing 协同、个性化战役与按账号度量，正是政企「按客户/行业精准营销」的方法论底座；全站营销赛道补强第三枪，与跨越鸿沟、定位构成营销铁三角。',
    meta: {
      publisher: '综合整理（公开方法论 + B2B 一线实践）',
      role: '营销/销售/大客户管理者',
      date: '2026年8月'
    },
    stats: [
      { num: '1', label: '个目标账号为中心' },
      { num: 'ICP', label: '理想客户画像' },
      { num: 'TAL', label: '目标客户清单' },
      { num: '1v1', label: '个性化攻势' }
    ],
    proposition: '高价值客户不是捞出来的，是锁定后营销销售协同「围猎」出来的——ABM 把资源压在少数能赢的账号上。'
  },
  {
    id: 'coaching-for-performance',
    title: '高绩效教练',
    author: '约翰·惠特默（John Whitmore）',
    subtitle: '用提问释放团队潜能导读',
    category: '团队管理 · 教练式领导',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    tags: ['教练', 'GROW模型', '提问', '潜能', '绩效', '倾听'],
    rating: 4.7,
    cover: '#3B5B9A',
    intro: '教练技术的开山之作，GROW 模型的总源头。它主张「绩效=潜能−干扰」，管理者的核心动作不是给答案，而是用结构化提问帮下属自己找到答案、释放被干扰压住的潜能。对带 13 区域 17 省一线团队的管理者，这是把「指令式」升级为「教练式」的底层操作系统；全站团队赛道补强第一枪。',
    meta: {
      publisher: 'Nicholas Brealey（简体中文：机械工业出版社）',
      role: '管理者/团队领导/HR/教练',
      date: '2026年8月'
    },
    stats: [
      { num: 'GROW', label: '教练四步' },
      { num: '=', label: '潜能−干扰' },
      { num: '1', label: '个核心：提问' }
    ],
    proposition: '最好的管理不是替下属解决问题，而是用对的问题让他自己解决——绩效的敌人是干扰，不是能力。'
  },
  {
    id: 'leadership-pipeline',
    title: '领导梯队',
    author: '拉姆·查兰（Ram Charan）、斯蒂芬·德罗特、詹姆斯·诺埃尔',
    subtitle: '六层领导力转型导读',
    category: '组织领导 · 梯队建设',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    tags: ['领导梯队', '六层转型', '角色转型', '能力时间价值', '人才盘点', '管理层级'],
    rating: 4.8,
    cover: '#5A4B8A',
    intro: '领导力发展的经典框架。它把企业从一线到 CEO 拆成六层，并指出每次晋层都必须完成「三种转换」：工作能力、时间配置、工作价值标准——多数管理者失败，是用旧层级的习惯做新层级的事。对管 13 区域 17 省、下属层层 manager 的区域总，这是识别「人卡在哪一层的转型」、做梯队盘点的标准地图；全站团队赛道补强第二枪。',
    meta: {
      publisher: 'Crown（简体中文：机械工业出版社）',
      role: '中高层管理者/HR/组织发展',
      date: '2026年8月'
    },
    stats: [
      { num: '6', label: '层领导力' },
      { num: '3', label: '类转型转换' },
      { num: '1', label: '张梯队地图' }
    ],
    proposition: '晋升不是权力变大，是工作内核必须重写——能力、时间、价值标准三样不换，人就卡在转型期。'
  },
  {
    id: 'crucial-conversations',
    title: '关键对话',
    author: '科里·帕特森（Kerry Patterson）等（VitalSmarts）',
    subtitle: '高风险沟通实战导读',
    category: '团队沟通 · 冲突管理',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'mindset'],
    tags: ['关键对话', 'CPR', '安全感', 'STATE法', '冲突', '沟通'],
    rating: 4.7,
    cover: '#8A6B3B',
    intro: '高风险沟通的工具箱。当「观点分歧 + 情绪激烈 + 后果重大」同时出现，人要么沉默要么暴力，对话就死。本书给出 CPR 分层、安全感重建、STATE 表达法，把「谈崩的对话」拉回建设性。对做绩效面谈、客户冲突挽回、跨团队争资源的管理者，这是高情绪场景下的沟通操作系统；与 rc32《学会提问》相邻但偏实战冲突，全站团队赛道补强第三枪。',
    meta: {
      publisher: 'McGraw-Hill（简体中文：机械工业出版社）',
      role: '管理者/销售/跨团队协作者',
      date: '2026年8月'
    },
    stats: [
      { num: 'CPR', label: '内容/模式/关系' },
      { num: 'STATE', label: '表达六步' },
      { num: '2', label: '个极端：沉默/暴力' }
    ],
    proposition: '关键对话死在沉默或暴力——重建安全感、用事实而非故事开场，才能把高风险沟通变成共识。'
  },
  {
    id: 'competitive-strategy',
    title: '竞争战略',
    author: '迈克尔·波特（Michael E. Porter）',
    subtitle: '结构化行业分析导读',
    category: '战略 · 行业分析',
    track: 'strategy',
    relatedTracks: ['strategy', 'leadership', 'marketing'],
    tags: ['五力模型', '三大通用战略', '价值链', '战略取舍', '差异化', '集中化'],
    rating: 4.9,
    cover: '#7A3B5A',
    intro: '竞争战略的方法论基石。波特把「竞争」的分析单元定为行业而非企业，用五力模型拆解行业利润结构，用总成本领先/差异化/集中化三大通用战略定位，用价值链看活动系统，并用「战略即取舍」警告「夹在中间」的失败。对政企业务选定位、看客户所在行业格局，这是最硬核的结构化武器；与 rc52《不战而胜》相邻但更偏框架工具，全站战略补强第一枪。',
    meta: {
      publisher: 'Free Press（简体中文：中信出版社）',
      role: '战略/销售/行业负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '力定格局' },
      { num: '3', label: '大通用战略' },
      { num: '1', label: '条铁律：取舍' }
    ],
    proposition: '战略不是口号，是取舍——不想清楚「不做什么」，就会夹在中间，被两头夹击。'
  },
  {
    id: 'ai-for-sales',
    title: 'AI for Sales（销售智能化实战）',
    author: '综合（基于 AI 销售一线实践与公开研究整理）',
    subtitle: '销售智能化落地导读',
    category: '销售科技 · AI 赋能',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'marketing'],
    tags: ['AI销售', '预测性线索评分', '对话智能', 'CRM智能化', '销售预测', '赋能', '人机协同'],
    rating: 4.5,
    cover: '#3B7A6B',
    intro: '销售智能化的落地手册（综合整理）。它把 AI 在销售里的真价值拆成可落地的几块：预测性线索评分、对话智能与教练、CRM 自动补录省力、AI 辅助邮件跟进、销售预测与 pipeline 健康度、赋能内容推荐，并划出数据隐私合规与人机协同的红线。对正在用销售易 NeoCRM 的团队，这是把「AI 辅助」从概念变成日常动作的路线图；全站销售赛道前瞻补强第一枪。',
    meta: {
      publisher: '综合整理（一线实践 + 公开研究）',
      role: '销售/销售管理/CRM运营',
      date: '2026年8月'
    },
    stats: [
      { num: '6', label: '类AI应用场景' },
      { num: '1', label: '条主线：省力→增效' },
      { num: '2', label: '条红线：合规/协同' }
    ],
    proposition: 'AI 在销售里不是替代人，是先替你省力（补录/评分）、再帮你增效（预测/教练）——人机协同才是主线。'
  },
  {
    id: 'new-solution-selling',
    title: '新解决方案销售（Solution Selling）',
    author: '基斯·伊迪斯（Keith Eades）',
    subtitle: '用痛点逻辑树卖解决方案',
    category: '销售方法 · 解决方案销售',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'account', 'mindset'],
    tags: ['解决方案销售', '痛点逻辑树', '买方流程', '量化影响', '控单', 'PIC/S'],
    rating: 4.5,
    cover: '#2E6E8E',
    intro: '解决方案销售的方法论闭环。它把「卖产品」升级为「卖业务结果」：用痛点逻辑树（Pain→Impact→Cause→Solution）挖出客户真实痛点，用买方流程（BFM）对齐销售动作，用美元化影响量化业务代价，再反过来掌控销售周期与预测。与米勒黑曼《战略销售》互补——战略销售重角色与控单，本书重痛点量化与逻辑闭环；是全站 solution selling 方向的补强。',
    meta: {
      publisher: 'McGraw-Hill（原版）',
      role: '销售/销售管理/售前',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '步痛点逻辑树 PIC/S' },
      { num: '1', label: '条主线：痛点→方案' },
      { num: '5', label: '个可落地工具' }
    ],
    proposition: '别再卖产品功能，先帮客户算清「不解决的代价」——美元化的痛点，才是方案成交的支点。'
  },
  {
    id: 'visual-hammer',
    title: '视觉锤（Visual Hammer）',
    author: '劳拉·里斯特劳特（Laura Ries） & 阿尔·里斯（Al Ries）',
    subtitle: '用视觉占据顾客心智',
    category: '营销 · 品牌定位',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['视觉锤', '语言钉', '品牌心智', '视觉营销', '定位', 'B2B品牌'],
    rating: 4.3,
    cover: '#C8553D',
    intro: '「定位」的孪生篇。它点破一个真相：语言（语言钉）负责说清楚，但视觉（视觉锤）才最容易被人记住——可口可乐的红色弧线、万宝路的牛仔，都是视觉锤钉进心智的范例。书中给出视觉锤的 11 种来源（形状/颜色/产品/创始人/标志……），并强调 B2B 同样需要视觉锤。与《定位》《品牌22律》构成定位系列三连环；对做政企品牌与方案 PPT 的团队，这是「让客户记住你」的视觉抓手。',
    meta: {
      publisher: 'HarperCollins（原版）',
      role: '营销/品牌/销售赋能',
      date: '2026年8月'
    },
    stats: [
      { num: '11', label: '种视觉锤来源' },
      { num: '1', label: '对定位的孪生补充' },
      { num: '5', label: '个可落地工具' }
    ],
    proposition: '语言钉说清定位，视觉锤钉进心智——没有视觉锤的定位，只能停留在 PPT 里。'
  },
  {
    id: '22-immutable-laws',
    title: '品牌22律（The 22 Immutable Laws of Branding）',
    author: '阿尔·里斯（Al Ries） & 劳拉·里斯特劳特（Laura Ries）',
    subtitle: '不可动摇的品牌定律',
    category: '营销 · 品牌定位',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['品牌', '品类定律', '品牌延伸', '公关', '命名', '定位系列'],
    rating: 4.2,
    cover: '#7A4F91',
    intro: '「定位」系列的延伸与实战化。它把品牌建设提炼为 22 条不可逆定律：收缩定律（聚焦一个品类而非扩张）、公关先于广告、命名定律、品类定律、以及最常被违反也最致命的品牌延伸定律。核心主张与《定位》《视觉锤》一脉相承——品牌的力量来自占据一个品类，而非无限延伸产品线。对政企品牌「做窄做深」有直接的纠偏价值。',
    meta: {
      publisher: 'HarperCollins（原版）',
      role: '营销/品牌',
      date: '2026年8月'
    },
    stats: [
      { num: '22', label: '条品牌定律' },
      { num: '1', label: '主线：聚焦品类' },
      { num: '5', label: '个可落地工具' }
    ],
    proposition: '品牌的力量来自占据一个品类，而非延伸出一堆产品——收缩，才是最好的扩张。'
  },
  {
    id: 'blue-ocean-strategy',
    title: '蓝海战略（Blue Ocean Strategy）',
    author: 'W. 钱·金（W. Chan Kim） & 勒妮·莫博涅（Renée Mauborgne）',
    subtitle: '开创无争市场的战略逻辑',
    category: '团队 · 战略思维',
    track: 'strategy',
    relatedTracks: ['strategy', 'leadership', 'marketing'],
    tags: ['蓝海战略', '价值创新', '四步动作', '战略布局图', '差异化', '去价格战', '定价书组'],
    rating: 4.6,
    cover: '#1F7A8C',
    intro: '与波特「竞争战略」互补的另一条战略路：不要在与对手血拼的红海里内卷，而去开创没有竞争的「蓝海」。核心工具是价值创新（Value Innovation）与四步动作框架（剔除-减少-增加-创造 ERRC），配合战略布局图与价值曲线、六条路径框架。对政企团队，它提供了避开招投标价格战、用场景化差异化方案突围的打法——与《让顾客自己来定价》组成「定价书组」：蓝海从战略层跳出价格战、价值创新重画价格要素；后者从机制层把价值变现金；优势谈判则管谈判桌上的价格博弈。',
    meta: {
      publisher: 'Harvard Business Review Press（原版）',
      role: '管理者/战略/业务负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '步动作 ERRC' },
      { num: '6', label: '条创新路径' },
      { num: '5', label: '个可落地工具' }
    ],
    proposition: '别在红海里拼价格，去开创一片没有竞争对手的蓝海——价值创新，才是增长的另一条路。'
  },
  {
    id: 'high-output-management',
    title: '高产出管理（High Output Management）',
    author: '安迪·格鲁夫（Andy Grove）',
    subtitle: '一线经理的日常动作手册',
    category: '团队 · 管理实务',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    tags: ['管理', '一对一会议', '目标KPI', '授权', '反馈', '时间杠杆'],
    rating: 4.7,
    cover: '#B5651D',
    intro: '英特尔前 CEO 格鲁夫写的管理经典，也是《领导梯队》的绝佳搭档：梯队讲「层级转型」，本书讲「日常怎么干」。它把管理定义成「通过他人完成工作」，并给出一线可抄的动作——1:1 一对一会议、目标与 KPI 设定、委派授权、绩效反馈、会议与决策、时间杠杆。对管着 13 区域 17 省的多层 manager，这是把「带团队」从感觉变成动作的底座。',
    meta: {
      publisher: 'Vintage（原版）',
      role: '一线经理/管理者',
      date: '2026年8月'
    },
    stats: [
      { num: '1:1', label: '会议是管理核心' },
      { num: '5', label: '步管理动作' },
      { num: '5', label: '个可落地工具' }
    ],
    proposition: '管理不是当官，是通过他人拿结果——1:1、KPI、反馈，是把「带人」从玄学变成动作的三件套。'
  },
  {
    id: 'innovators-dilemma',
    title: '创新者的窘境（The Innovator’s Dilemma）',
    author: '克莱顿·克里斯坦森（Clayton M. Christensen）',
    subtitle: '大公司为何在颠覆中失败',
    category: '团队 · 战略思维',
    track: 'strategy',
    relatedTracks: ['strategy', 'leadership', 'marketing'],
    tags: ['颠覆式创新', '延续性创新', 'RPV框架', '价值网络', '破坏性创新', '创新管理'],
    rating: 4.6,
    cover: '#2D6A4F',
    intro: '「跨越鸿沟」的兄弟篇，专讲创新为什么难。克里斯坦森用 RPV 框架（资源·流程·价值观）解释：正是那些让大公司成功的管理动作，导致它们在颠覆式创新面前失败——因为价值网络把资源锁在原有客户与利润池里。书中给出破坏性创新的两条路径（低端颠覆/新市场颠覆）与建立独立创新单元的解法。对科技与政企玩家，这是「别被小颠覆者掀翻」的预警与对策。',
    meta: {
      publisher: 'Harvard Business Review Press（原版）',
      role: '管理者/战略/创新负责人',
      date: '2026年8月'
    },
    stats: [
      { num: 'RPV', label: '框架解释失败' },
      { num: '2', label: '条颠覆路径' },
      { num: '5', label: '个可落地工具' }
    ],
    proposition: '杀死巨头的不是对手，是自己成功的流程——当颠覆从低端或新市场来，独立小队才扛得住。'
  },
  {
    id: 'principles',
    title: '原则（Principles）',
    author: '瑞·达里奥（Ray Dalio）',
    subtitle: '用可执行的准则把决策交给系统',
    category: '团队 · 决策准则',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    tags: ['原则', '可信度加权', '极度求真', '五步流程', '决策系统', '反思'],
    rating: 4.4,
    cover: '#9A2D2D',
    intro: '桥水基金创始人达里奥把毕生决策方法写成「原则」。核心是用可信度加权决策替代一言堂，用极度求真与极度透明打破信息过滤，用五步流程（目标→问题→诊断→方案→执行）把目标变成结果，再把原则编写成可执行的算法。与《思考快与慢》《纳瓦尔宝典》互补——它给管理者一套「把团队决策从靠人变成靠系统」的底座。',
    meta: {
      publisher: 'Simon & Schuster（原版）',
      role: '管理者/团队/决策者',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '步目标流程' },
      { num: '1', label: '条主线：求真求透' },
      { num: '5', label: '个可落地工具' }
    ],
    proposition: '把决策从「靠老板拍脑袋」变成「靠可信度加权」——极度求真，才敢极度透明。'
  }

  , {
    id: 'ji-kong',
    title: '技控：向方法要效率',
    author: '刘春雷 / 易虹 / 王琳',
    subtitle: '绩效改进·技控思维导读',
    category: '团队 · 绩效改进',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy', 'mindset'],
    tags: ['技控', '人控', '绩效改进', '行为工程模型', 'CODE模型', '4E原则', '简化事赋能人', '可复制扩张'],
    rating: 4.7,
    cover: '#2D7A6B',
    intro: '华商基业三位深耕绩效改进二十余年的专家，把「为什么很多团队越管人越累、越考核越差」这件事讲透了。它的核心一句话：做一件事的效率 = 人的效率 + 方法的效率，而管理者 90% 的精力都砸在只占 25% 的「人」上，却忽略了占 75% 的「方法/环境」。基于吉尔伯特行为工程模型（BEM），本书给出人人可套的 CODE 四步技控密码（选题→展开→开发→定型）与 4E 优选原则，并把技控分成岗位 / 流程 / 系统 / 生态四级进阶。对管着一支分散在多地的队伍、靠层层 manager 拿结果的管理者，这是把「靠人盯人」升级为「靠系统赋能」的底层操作系统——先简化事，再赋能人。',
    meta: {
      publisher: '中信出版集团（2024.04）· 华商基业',
      role: '管理者 / 团队 / 业务负责人',
      date: '2026年8月'
    },
    stats: [
      { num: 'CODE', label: '技控四步' },
      { num: '75/25', label: '环境/人占比' },
      { num: '4E', label: '优选原则' },
      { num: '4', label: '级技控进阶' }
    ],
    proposition: '管理的核心不是改变人，而是搭建让人轻松做对事的环境、流程与工具——先简化事，再赋能人，靠方法拉开效率差距。'
  }

  , {
    id: 'smart-pricing',
    title: '让顾客自己来定价（Smart Pricing）',
    author: '贾格莫汉·拉古（Jagmohan Raju）/ 张忠（Z. John Zhang）',
    subtitle: '世界最盈利公司的创新定价策略',
    category: '营销 · 定价策略',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['定价', '支付意愿', '价值定价', '动态定价', '零定价', '绩效定价', '差异化定价', '订购式定价', '价格战', '微定价'],
    rating: 4.6,
    cover: '#B5651D',
    intro: '沃顿商学院营销学教授拉古与张忠合著的定价实战书。核心观点：定价是企业拉动利润最强的杠杆——价格提升 1%，盈利能力可提升 10.29%（远超销量提升的 3.28%）。书中系统拆解 9 大创新定价策略（意愿定价/零定价/价格战/微定价/自动降价/动态定价/订购式定价/差异化定价/绩效定价），并用 Google、Priceline、迪士尼、麦当劳等真实案例说明「怎么收费」往往比「收多少」更能决定盈利。对政企 B2B 场景，它把「报价」从谈判尾声的被动动作，变成一套可主动设计的产品化能力。',
    meta: {
      publisher: '中国人民大学出版社（2012，刘媛媛 译）',
      role: '营销 / 销售 / 产品负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '9', label: '大创新定价策略' },
      { num: '1%', label: '提价 → 利润 +10.29%' },
      { num: '3', label: '大定价误区' }
    ],
    proposition: '定价不是谈判最后一步的「讨价还价」，而是产品设计里最先该想清楚的核心战略——怎么收费，往往比收多少更重要。'
  },
  {
    id: 'escape-velocity',
    title: '换轨策略',
    author: '杰弗里·摩尔（Geoffrey A. Moore）',
    subtitle: '持续增长的新五力分析',
    category: '企业战略 · 组织转型',
    track: 'strategy',
    relatedTracks: ['strategy', 'leadership', 'marketing'],
    tags: ['品类力', '新五力模型', '组织惯性', '投资组合', '品类成熟生命周期', '第二曲线', '战略转型', '增长突围'],
    rating: 4.7,
    cover: '#3A6EA5',
    intro: '《跨越鸿沟》作者摩尔写给「已经跨越了鸿沟、却卡在成熟期」的企业的续集。它不教你怎么赢下一场仗，而教你怎么让一家赢过的公司不被自己的胜利困死——摩尔把这种拽力叫「过往引力（Pull of the Past）」：成熟业务用它的规模、利润和话语权，吸走本该投向新赛道的资本、人才与注意力。本书用「新五力模型」与「品类成熟生命周期」把增长的根从「公司强不强」翻转到「你经营的品类本身有没有力」，再用「组合管理 + 组织隔离」给出抵达「逃逸速度」的操盘手册。对正带一片成熟区域又必须长出新增长曲线的管理者，它是战略与组织双视角的必读。',
    meta: {
      publisher: '机械工业出版社（2023，祝惠娇 译）',
      role: '企业一号位 / 事业部负责人 / 战略 / 组织发展',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '大新五力来源' },
      { num: '4', label: '段品类成熟周期' },
      { num: '1', label: '道过往引力' }
    ],
    proposition: '企业的衰退，往往不是做错了什么，而是把「曾经对的事」做得太好，以至于腾不出手去做「未来对的事」——换轨的本质，是用组合管理与组织隔离的纪律持续对抗过往引力。'
  },
  {
    id: 'procurement-40',
    title: '采购4.0',
    author: '姜宏锋',
    subtitle: '客户经营视角导读',
    category: '采购与供应链 · 客户视角',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'industry'],
    tags: ['采购四阶段', '阳光采购', '战略采购', 'TCO', '供应商分级', '供应链生态', '降本增效', '招投标'],
    rating: 4.5,
    cover: '#2E7D6B',
    intro: '客户的采购部门正在从「买东西的后台」变成「管利润的前台」。姜宏锋用采购四阶段进化模型（人治型供应采购→法治系统阳光采购→跨部门协同战略采购→供应链生态价值采购）与 GPS 升级路径，讲透客户采购体系的完整升级逻辑。对政企 B2B 销售而言，看清客户的采购段位，才能配得上正确的卖法——对 2.0 阶段客户拼合规响应、对 3.0 阶段客户拼 TCO 价值、对 4.0 阶段客户拼生态位。',
    meta: {
      publisher: '机械工业出版社（2016 第一版 / 2019 第二版）',
      role: '客户经理 / 售前 / 政企销售管理者 / 渠道与交付负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '段采购进化模型' },
      { num: '14', label: '类落地工具表单' },
      { num: '1', label: '条 GPS 升级路径' }
    ],
    proposition: '客户的采购已经从人治比价进化到供应链生态价值采购——销售的责任，是看清客户采购站在哪个阶段，然后用配得上这个阶段的卖法去赢。'
  },
  {
    id: 'insight-principle',
    title: '洞察力原则',
    author: '[美]利亚姆·费伊（Liam Fahey）著 / 张馨月 译',
    subtitle: '战略洞察视角导读',
    category: '市场洞察 · 决策机制',
    track: 'strategy',
    relatedTracks: ['strategy', 'marketing', 'mindset'],
    tags: ['4I钻石框架', '4S周期', '变革洞察', '价值检测', '六大洞察因素', '洞察文化', '市场洞察', '决策机制'],
    rating: 4.6,
    cover: '#5B4B8A',
    intro: '每家公司都不缺数据，缺的是从数据里长出来、还能推进决策的洞察。费伊给出完整机制：4I 钻石（指标→推断→洞察→影响）把数据炼成洞察，4S 周期（架构→探查→塑造→成型）把洞察推进决策，价值检测一问杀死 90% 的自我感动式分析，再用文化与流程让这一切可持续。对天天泡在行业数据里、却总觉得「看了等于没看」的市场与战略人，这是方法论底座之书。',
    meta: {
      publisher: '中国科学技术出版社（2022，原书 Insight Discipline）',
      role: '市场 / 战略负责人 / 一线管理者 / 行业研究者',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '环 4I 钻石链条' },
      { num: '4', label: '步 4S 洞察周期' },
      { num: '1', label: '道价值检测关' }
    ],
    proposition: '数据和分析是必要的，但只有数据和分析是不行的——洞察的本质是理解的转变，而它的价值在于进入决策；说不出「改变了哪个决策」的分析，还不配叫洞察。'
  },
  {
    id: 'cognitive-drive',
    title: '认知驱动',
    author: '周岭',
    subtitle: '管理成事输出视角导读',
    category: '认知与成事',
    track: 'mindset',
    relatedTracks: ['mindset', 'leadership', 'sales-craft'],
    tags: ['价值创造', '外向成长', '身份认同', '写下来', '降低期待', '深度练习', '作品意识', '环境杠杆'],
    rating: 4.8,
    cover: '#1F6E5C',
    intro: '《认知觉醒》姊妹篇。前一本教你想清楚（元认知、舒适区边缘），这一本教你做成事：从围着自转的「内向成长」（早起读书跑步的习惯养成）转向产出作品的「外向成长」，用价值、身份、心理三大心法加上策略、战略、成事三大技法，把「很努力却看不到希望」翻译成一条可执行的成事路径。以管理者视角重读：帮成员完成「目标觉醒」、用环境杠杆替代意志力、把团队经验沉淀成「别人拿去就能用」的作品。',
    meta: {
      publisher: '人民邮电出版社（2021）',
      role: '管理者 / 销售 leader / 自我成长者',
      date: '2026年8月'
    },
    stats: [
      { num: '3', label: '章成事心法' },
      { num: '3', label: '章成事技法' },
      { num: '1', label: '件对他人有用的事' }
    ],
    proposition: '做到，是最高等级的成长——从围着自转的「内向成长」转向产出作品的「外向成长」，做成一件对他人很有用的事，成为一个有价值的人。'
  },
  {
    id: 'smart-thinking',
    title: '如何成为更聪明的人',
    author: '[英]布莱恩·格里瑟姆（Brian Greetham）著 / 杨惠 译',
    subtitle: '敏捷思考视角导读',
    category: '思维方法 · 决策质量',
    track: 'mindset',
    relatedTracks: ['mindset', 'strategy', 'sales-craft'],
    tags: ['敏捷思考', '概念思维', '创新思考', '最优化决策', '系统1与系统2', '元认知', '错误认知', '决策质量'],
    rating: 4.6,
    cover: '#2C5F8A',
    intro: '一无所知的麻烦不大，错误认知的麻烦才大。格里瑟姆的诊断是：人的判断失误多半不是因为无知，而是被「脑补」和碎片信息困住——我们并不天生擅长思考，却每天要在一堆不完整信息里下判断。他给出一套超越批判性思维的「敏捷思考」：概念思维（把概念拆开再重组，自己长出判断）、创新思考（用提问把想法组织成新组合）、最优化决策（基于有效信息、实事求是，并学会接受不可控）。对要在多区域、多项目、快节奏里做判断的管理者，这是一套给思考装上刹车和仪表盘的方法。',
    meta: {
      publisher: '江西人民出版社（2020，原书 Smart Thinking）',
      role: '管理者 / 销售 leader / 需要高频决策的一线负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '3', label: '层敏捷思考' },
      { num: '2', label: '套思维系统' },
      { num: '1', label: '条元认知主线' }
    ],
    proposition: '思考的质量决定判断的质量；而多数错误判断不是因为知道得太少，而是因为从没检查过自己是怎么知道的。'
  },
  {
    id: 'tomorrowmind',
    title: '我们终将穿越风暴',
    author: '[美]马丁·塞利格曼、加布里埃拉·罗森·凯勒曼 著 / 赵昱鲲 译',
    subtitle: '穿越不确定性视角导读',
    category: '心理韧性 · 不确定性',
    track: 'mindset',
    relatedTracks: ['mindset', 'leadership', 'sales-craft'],
    tags: ['5种心理力量', '韧性', '意义与要紧感', '融洽关系', '展望能力', '创造力', '不确定性', '积极心理学'],
    rating: 4.7,
    cover: '#3A7CA5',
    intro: '「积极心理学之父」塞利格曼与凯勒曼把这个时代比作激流：我们每天都像在皮划艇上漂流，不知道下一段是平稳水面、旋涡还是礁石。风暴不可控，但应对它的心理力量可以练。基于全球数十万名员工的数据与研究，他们给出穿越不确定性的 5 种心理力量：韧性（应对变化的基石）、意义和要紧感（内在动力）、快速建立融洽关系以获得社会支持（联结）、展望能力（对未来的信心与信念）、创造力和创新（人类独有的天赋）。对带着一片区域在行业周期、组织调整、技术冲击里找增长的管理者，这是一本「先把人稳住，再把事做成」的带队手册。',
    meta: {
      publisher: '机械工业出版社（2025，原书 Tomorrowmind）',
      role: '区域管理者 / 团队 leader / 处于高不确定性岗位的人',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '种心理力量' },
      { num: '3', label: '步展望式行动' },
      { num: '1', label: '条穿越风暴路径' }
    ],
    proposition: '不确定的是环境，可以选择的是应对它的心理力量——幸福感和意义不是等风暴过去后领到的奖赏，而是在风暴里自己创造出来的。'
  },
  {
    id: 'success-mindsets',
    title: '心态',
    author: '[美]赖安·戈特弗雷森（Ryan Gottfredson）',
    subtitle: '四类心态视角导读',
    category: '心智模式 · 领导自我',
    track: 'mindset',
    relatedTracks: ['mindset', 'leadership', 'sales-craft'],
    tags: ['心态过滤器', '成长型心态', '开放型心态', '进取型心态', '外向型心态', '限制心态', '自我觉察', '心态改写'],
    rating: 4.6,
    cover: '#8A5A2C',
    intro: '德韦克之后，心态研究又往前走了一步。戈特弗雷森指出：成长型思维只是四种关键心态之一，真正决定一个人能走多远的，是 4 组心态的组合——固定型 vs 成长型（能力能否改变）、封闭型 vs 开放型（能否接受新信息与认错）、防御型 vs 进取型（躲风险还是追机会）、内向型 vs 外向型（眼里只有自己，还是看得见他人的价值）。心态是心理能量的过滤器，像一副看不见的镜片和无形的船舵，在不知不觉中决定了你怎么诠释信息、怎么做决策、怎么对待他人。对带团队的管理者，这本书的价值在于：它把「这个人不行」的判断，换成了「他在哪一组心态上卡住了」的诊断。',
    meta: {
      publisher: '国际文化出版公司（2021）',
      role: '管理者 / 团队 leader / 想改变团队氛围的人',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '组关键心态' },
      { num: '8', label: '种心态模式' },
      { num: '4', label: '步改写路线' }
    ],
    proposition: '你看到的世界，是你心态过滤后的世界；换不了心态，就换不了结果——而改变的第一步，是觉知自己此刻正戴着哪一副镜片。'
  },
  {
    id: 'shuzhi-enterprise',
    title: '数智强企：国有企业数智化转型指南',
    author: '徐恩庆 / 何川 / 董恩然 / 罗欧',
    subtitle: '五维转型框架与 IOMM 能力模型',
    category: '行业科技 · 数字化转型',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'leadership'],
    tags: ['数字化转型', '国企', 'IOMM', '数智化', '五维框架', '战略', '技术', '标准', '规划', '实践', '一把手'],
    rating: 4.5,
    cover: '#2E6B8A',
    intro: '中国信通院四位研究者多年跟国企一起做数字化转型的产物。它把转型拆成战略、技术、标准、规划、实践五个维度，点出五大结构性痛点——一把手压力、业务与技术鸿沟、技术热点冲击、转型与平衡、数科公司定位模糊——并给出 IOMM 六大能力域与六大价值域作为共同评估语言。对 ToB 销售与管理者的价值在于：它把客户的「 resistance 」翻译成了五个可讨论的命题。',
    meta: {
      publisher: '人民邮电出版社（2026.02）',
      role: 'ToB 销售与商务 / 政企客户管理者 / 数字化转型方案制定者',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '转型维度' },
      { num: '5', label: '类结构性痛点' },
      { num: '6', label: '个 IOMM 能力域' },
      { num: '6', label: '个 IOMM 价值域' },
      { num: '7', label: '章实战框架' }
    ],
    proposition: '国企数字化推不动，问题不在技术——而在战略上缺机制、标准上缺共同语言、规划上想一步到位；转型最重要的产出不是系统，是会用系统的人。'
  },
  {
    id: 'ai-agents-sales-revenue',
    title: 'AI 销售智能体实战',
    author: '秋叶 / 宋博 / 江源媛',
    subtitle: '16 类真场景 · 扣子智能体实操',
    category: '销售打法 · AI 工具',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'marketing', 'industry'],
    tags: ['AI 销售', '智能体', '扣子 Coze', '话术演练', '异议处理', '销售场景', '16类场景'],
    rating: 4.4,
    cover: '#6B4E8A',
    intro: '秋叶团队把销售最常见的 16 个死磕场景——需求洞察、话术演练、异议处理、报价谈判、客户跟进、复盘优化——逐一拆成 AI 智能体可执行的工作流。书的价值不在「AI 是什么」，而在于它给了你一张「哪个场景该上哪个智能体」的对照表，把销售从重复劳动里解放出来，把精力留给需要人做的部分：关系、判断和决策。',
    meta: {
      publisher: '中信出版社（2026.06）',
      role: 'B2B 销售 / 销售管理者 / 想用 AI 提效的业绩负责人',
      date: '2026年8月'
    },
    stats: [
      { num: '16', label: '类真场景' },
      { num: '4', label: '个核心智能体' },
      { num: '3', label: '周上手周期' }
    ],
    proposition: 'AI 替你做完那 80% 的重复活，剩下 20% 才是你的护城河——不是更努力，是更聚焦。'
  },
  {
    id: 'deep-calculating-network',
    title: '深入浅出算力网络',
    author: '钱岭',
    subtitle: '算力即服务的网络技术与实践',
    category: '行业科技 · 通信基础设施',
    track: 'industry',
    relatedTracks: ['industry', 'strategy'],
    tags: ['算力网络', '通信', '工信部', '算力即服务', 'ICT 基础架构', '政务云', '东数西算'],
    rating: 4.3,
    cover: '#3A7CA5',
    intro: '从「买设备」到「买算力服务」，这是 ICT 基础架构接下来十年最大的商业重构。钱岭把算力网络的底层原理、组网方式、管控调度讲得深入浅出，给政务/cosity/运营商做ICT方案的人提供了一套能和客户对上话的技术语言——算力感知、度量、调度、网络融合四个关键词，是政企售前的新标配。',
    meta: {
      publisher: '人民邮电出版社（2025.06）',
      role: '政企售前/方案经理 / 运营商渠道 / 想把技术语言翻译成业务价值的销售',
      date: '2026年8月'
    },
    stats: [
      { num: '4', label: '个技术关键词' },
      { num: '3', label: '类组网方案' },
      { num: '5', label: '个政务场景映射' }
    ],
    proposition: '争夺客户的不只是产品参数，还有「你讲不讲得清下一代基础设施长什么样」。'
  },
  {
    id: 'ai-agents-sales-revenue-en',
    title: 'AI Agents for Sales & Revenue Operations',
    author: 'Kenneth Mangum',
    subtitle: 'MEDDIC / BANT / Challenger 三法 AI 化改造',
    category: '销售打法 · 国际视野',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'marketing'],
    tags: ['AI Agent', 'MEDDIC', 'BANT', 'Challenger Sale', '营收运营', 'Forecast', '英文'],
    rating: 4.5,
    cover: '#8A6B3C',
    intro: '一本用 AI Agent 重新组织销售与营收运营全流程的英文实操书。它的独特价值在于：不是泛泛说「AI 能帮销售」，而是把 MEDDIC、BANT、Challenger Sale 三种主流销售方法论的每一个步骤，拆成 AI Agent 可以接手的环节。对已经有《区域经理项目成功率检视执行手册》在跑 MEDDPICC 的团队来说，这是一份现成的英文对照插件。',
    meta: {
      publisher: 'Self-Published（2026 中期）',
      role: '想要 MEDDIC/BANT/Challenger AI 化对照的销售团队',
      date: '2026年8月'
    },
    stats: [
      { num: '3', label: '种方法论映射' },
      { num: '6', label: '个核心 Agent' },
      { num: '2', label: '条业务线（销售+营收运营）' }
    ],
    proposition: 'AI 不是替代销售，是把方法论从「靠人记」变成「系统跑」。'
  },
  {
    id: 'calculating-rise',
    title: '算力崛起：重塑未来经济与社会',
    author: '信通院 王骏成 / 黄伟 / 黄璜',
    subtitle: '算力即国力的论证与ToG场景落点',
    category: '行业科技 · 政策与产业',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'sales-craft'],
    tags: ['算力', '信通院', '新质生产力', '东数西算', '政务 ToG', '国力竞争', '基础设施'],
    rating: 4.4,
    cover: '#5A7A3A',
    intro: '信通院出品的算力产业蓝皮书式专著，核心论证只有一句：算力已经像电力一样成为基础生产力，而且正在成为国家间竞争的基础维度。对做政企的销售和市场人，这本书是现成的「一句话素材库」——面对政务客户、央国企，你不用再自己组织逻辑，直接把书里的论证框架拿过来就能用。',
    meta: {
      publisher: '人民邮电出版社（2025.08）',
      role: '政企销售 / ToG 内容策划 / 想要一句话素材的商务人士',
      date: '2026年8月'
    },
    stats: [
      { num: '5', label: '章论证主线' },
      { num: '4', label: '类政务场景映射' },
      { num: '1', label: '句电梯说法' }
    ],
    proposition: '下一轮客户问「为什么要现在建算力」——你手里已经有了答案。'
  },
  {
    id: 'sales-brainwashing',
    title: '销售洗脑',
    author: '[美] 哈里·J·弗里德曼',
    subtitle: '销售·营销视角导读',
    category: '零售销售实战',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'marketing'],
    tags: ['零售销售', '销售话术', '顾客心理', '七步成交法', '问答赞', '烟熏法', '销售洗脑'],
    rating: 4.5,
    cover: '#C0392B',
    intro: '国际零售权威哈里·弗里德曼服务全球 50 万家零售终端后，把优秀销售员「难以言传的成交能力」提炼成一套可复制、可执行、可验证的系统方法。核心武器只有三件——开放式提问、问答赞技巧、烟熏法——但组合起来能应对从进店到成交到复购的全链路。对做 B2B 政企销售的读者，这本书的底层逻辑比话术本身更有用：客户说「我再看看」的时候，问题不在产品，在你没挖到他真正的顾虑。',
    meta: {
      publisher: '中信出版集团（2016.09）',
      role: '一线销售 / 销售管理者 / 想系统补基本功的政企销售',
      date: '2026年9月'
    },
    stats: [
      { num: '8', label: '黄金法则' },
      { num: '7', label: '步成交法' },
      { num: '3', label: '项核心武器' },
      { num: '50万', label: '家零售终端验证' }
    ],
    proposition: '客户说「我再看看」——不是拒绝，是你还没问到他真正在意的那件事。'
  },
  {
    id: 'customer-acquisition-sales',
    title: '拓客销售：可持续的营收增长',
    author: '[美] 艾伦·罗斯 / 玛丽露·泰勒',
    subtitle: '销售·营销视角导读',
    category: 'B2B 拓客实战',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'marketing', 'strategy'],
    tags: ['B2B 销售', '陌生推销拓客', 'SDR/AE 分工', '销售线索', '营收增长', '拓客 2.0', '销售自动化'],
    rating: 4.7,
    cover: '#2C6E8F',
    intro: '硅谷销售圣经缔造者艾伦·罗斯与战略销售管道咨询公司创始人玛丽露·泰勒合著，专为 B2B 企业打造的实战型销售指南。核心命题只有一句：可持续的营收增长不是靠存量客户深耕，而是靠系统化的外拓客户开发。书中提出「陌生推销拓客 2.0」，把 SDR 与 AE 分工、线索流水线、销售自动化系统串成一条可度量的增长链。对政企行业的 多个区域来说，这本书是把「等商机」变成「造商机」的操作手册。',
    meta: {
      publisher: '北京联合出版公司（2026.01）',
      role: 'B2B 销售管理者 / 区域负责人 / SDR 团队',
      date: '2026年9月'
    },
    stats: [
      { num: '2.0', label: '拓客模式' },
      { num: '8', label: '章实战指南' },
      { num: '3', label: '家标杆企业验证' },
      { num: '1', label: '条增长链路' }
    ],
    proposition: '营收增长的秘密不在成交那一步，在成交之前你有没有持续造出足够多的高质量线索。'
  },
  {
    id: 'deep-thinking',
    title: '深度思维',
    author: '葉修',
    subtitle: '技术大师与思维的格局',
    category: '思维方法 · 格局与技术',
    track: 'mindset',
    relatedTracks: ['mindset', 'strategy', 'sales-craft'],
    tags: ['深度思维', '5Why', '5So', '换位思维', '六顶思考帽', '矩阵分析', '概率思维', '系统思维', '长期主义'],
    rating: 4.6,
    cover: '#3D5A80',
    intro: '一本讲「怎么想」的书。上篇《技术大师》给工具——5Why 找根因、5So 看趋势、换位思维理解他人、矩阵分析梳理复杂信息；下篇《思维的格局》给视野——长期主义、系统思维、概率思维、反直觉决策。对做销售和带团队的人来说，这本书的价值比很多「话术书」更底层：思维工具的丰富度和思维链条的长度，决定了你在复杂局面下是「凭感觉拍板」还是「有框架地判断」。',
    meta: {
      publisher: '天地出版社（2018.09）/ 人民邮电出版社（2023.09 升级版）',
      role: '销售 / 营销 / 团队管理者 / 所有需要频繁做判断的人',
      date: '2026年9月'
    },
    stats: [
      { num: '2', label: '篇（技术+格局）' },
      { num: '7', label: '种核心思维工具' },
      { num: '9', label: '章实战拆解' }
    ],
    proposition: '思维的深度，决定了未来的高度。'
  },
  {
    id: 'scene-intelligence',
    title: '场景智能：AI原生的硅基管理',
    author: '王志国',
    subtitle: '从碳基管理到硅基管理的范式跃迁',
    category: 'AI 原生管理 · 组织转型',
    track: 'strategy',
    relatedTracks: ['strategy', 'leadership', 'industry'],
    tags: ['场景智能', 'AI原生', '硅基管理', '碳基管理', '四差', '四步闭环', '四大智能体', 'AIOS', '战略经营图', '指标穿行'],
    rating: 4.7,
    cover: '#2D6B8A',
    intro: '创维集团 CTO 王志国的 AI 原生管理实战手册。核心命题：企业的管理范式正在从「碳基」（依赖人脑与人际关系）转向「硅基」（以 AI 为底层决策逻辑）。书中提出场景智能模型——四步闭环（感知→规划→执行→反馈）+ 四大智能体（企业/岗位/员工/任务），配套三件套落地工具（战略经营图、价值链、指标穿行）。案例来自酷开网络和绝味食品的真实转型。对做管理和带团队的人来说，这本书把「AI 落地」从「技术问题」重新定义成了「管理范式问题」。',
    meta: {
      publisher: '电子工业出版社（2026.06）',
      role: '企业管理者 / 战略负责人 / 组织变革推动者 / 想理解 AI 原生管理的业务 leader',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '篇（困局·模型·实战）' },
      { num: '4', label: '步闭环' },
      { num: '4', label: '个智能体' },
      { num: '3', label: '件套落地工具' }
    ],
    proposition: '不是「给碳基管理加 AI」，而是「换一套以 AI 为底层逻辑的硅基管理体系」。'
  },
  {
    id: 'sales-operations-management',
    title: '销售运营管理',
    author: '黄迪祺（Steven Huang）',
    subtitle: '世界500强如何运筹帷幄、决胜市场',
    category: '销售运营 · 业务管理体系',
    track: 'strategy',
    relatedTracks: ['strategy', 'sales-craft', 'leadership'],
    tags: ['4+1管理模式', 'GIFTS模型', '年度运营计划体系', '市场目标', '策略制定', '销售组织设计', '费用预算', '绩效管理', '销售激励', '业务分析', 'LTC', '销售运营BP'],
    rating: 4.8,
    cover: '#1F4E5F',
    intro: '国内第一部系统介绍销售运营管理的专著。作者黄迪祺历任华为、通用电气、诺和诺德等跨国企业中国区销售运营负责人，把世界500强的业务管理逻辑压缩成五个问题——你能做到多少？需要多少人？需要多少费用？打算怎么干？打赢了期望什么回报（4+1 管理模式 / GIFTS）。全书分概念、实践、趋势三篇，覆盖年度运营计划体系、市场目标、策略制定、销售组织设计与人员部署、绩效管理与业务分析、销售激励与奖金设计、形成业务计划，并附三个本土落地案例。它解决的是"战略与结果之间断层"的问题：相当多的企业有指标管理，却没有策略管理。对业务负责人和销售运营岗，这是一本可以直接当年度计划操作手册来用的书。',
    meta: {
      publisher: '中华工商联合出版社（2018.11 初版 / 2024.09 第 2 版全新修订）',
      role: '业务负责人 / 销售总监 / 销售运营（BP）/ 人力与财务 BP',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '篇（概念·实践·趋势）' },
      { num: '4+1', label: '管理模式（GIFTS）' },
      { num: '8', label: '大运营模块' },
      { num: '13', label: '章实战拆解' }
    ],
    proposition: '相当多的企业有指标管理，而没有策略管理——你问目标他答得清，问策略他就模糊了。'
  },
  {
    id: 'sales-team-leadership',
    title: '销售团队这样带',
    author: '迈克·温伯格（Mike Weinberg）',
    subtitle: '把「超级销售」变成「团队领导」的实战手册',
    category: '销售管理 · 团队带教',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'leadership'],
    tags: ['销售管理', '团队带教', '时间分配', '过程指标', '1对1辅导', '陪访', '淘汰机制'],
    rating: 4.7,
    cover: '#2B5C8F',
    intro: '温伯格继《销售加速器》之后的销售管理专著，专门回答一个问题：「我被提拔为销售 manager 了，但我只会自己做业务，怎么带团队？」全书用 26 条管理错误清单 + 时间分配公式 + 过程指标体系 + 辅导节奏设计 + 团队淘汰决策，把「销售高手」到「销售管理者」的转型拆成可操作的动作。核心命题：管理不是「自己做更多」，是「让团队做更多」——你的时间分配决定了团队的能力分布。',
    meta: {
      publisher: '圣智学习（Cengage，2024）',
      role: '新任销售管理者 / 销售总监 / 想从自己干到带人干的销售骨干',
      date: '2026年9月'
    },
    stats: [
      { num: '26', label: '条管理错误' },
      { num: '3', label: '类时间分配' },
      { num: '5', label: '项过程指标' },
      { num: '4', label: '步辅导节奏' }
    ],
    proposition: '你的时间花在哪，团队的能力就在哪。管理者不是「更努力的销售」，是「让团队不再需要你也能赢的人」。'
  },
  {
    id: 'sales-eq',
    title: '销售情商',
    author: '埃里克·巴克（Eric Barker）',
    subtitle: '从「会说话」到「会读人」——销售的四层情商实战',
    category: '销售打法 · 沟通信任',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'mindset'],
    tags: ['销售情商', '四层模型', '触发词管理', '客户情绪', '过程对齐', '电话脚本'],
    rating: 4.6,
    cover: '#3A7CA5',
    intro: '巴克把「情商」这个被说烂的词，拆成销售可以训练的四层能力——识别自己的情绪、管理自己的情绪、识别客户的情绪、用情绪影响客户。全书配套触发词管理表、客户情绪类型判断、销售过程与买方过程对齐、电话触达脚本。它解决的是「销售不会读人」的问题：你可以在产品、方案、价格上都赢，但如果你读不懂客户的情绪，客户就不会选你。',
    meta: {
      publisher: '圣智学习（Cengage，2024）',
      role: '一线销售 / 销售管理者 / 想提升客户沟通质量的人',
      date: '2026年9月'
    },
    stats: [
      { num: '4', label: '层情商模型' },
      { num: '6', label: '类客户情绪' },
      { num: '5', label: '个实战工具' },
      { num: '2', label: '套对齐框架' }
    ],
    proposition: '销售的终极竞争力不是话术，是让客户在你面前感到「被理解」——而这是可以训练的。'
  },
  {
    id: 'insanely-simple',
    title: '极其简单',
    author: '约翰·祖克尔曼（John Zook）',
    subtitle: '把复杂的事拆成 10 个简单原则',
    category: '战略经营 · 极简思维',
    track: 'strategy',
    relatedTracks: ['strategy', 'mindset'],
    tags: ['极简思维', '10原则', '砍掉清单', '价值主张', '诚实沟通', '小团队自检'],
    rating: 4.5,
    cover: '#5D8AA8',
    intro: '祖克尔曼是 BCG 董事总经理，他发现最优秀的商业领袖不是最聪明的，是最擅长「把事情变简单」的。全书提出 10 个简单原则——Think Honest、Think Small、Think Minimal、Think Opposite、Think Ownership 等——每个原则配一个砍掉清单和一个自检表。它解决的是「商业沟通越来越复杂」的问题：客户听不懂、团队记不住、执行走样，都是因为没有把核心信息压到一句话。',
    meta: {
      publisher: '波士顿咨询集团（BCG Press，2023）',
      role: '企业管理者 / 战略负责人 / 市场与品牌负责人 / 想把复杂问题讲简单的人',
      date: '2026年9月'
    },
    stats: [
      { num: '10', label: '个简单原则' },
      { num: '6', label: '个实战工具' },
      { num: '3', label: '个砍掉清单' },
      { num: '1', label: '句话价值主张' }
    ],
    proposition: '简单不是「降低质量」，是「把最重要的那件事找出来，其他的都砍掉」。'
  },
  {
    id: 'sales-channel',
    title: '做销售就是做渠道',
    author: '迈克·温伯格（Mike Weinberg）',
    subtitle: '从「跑客户」到「管渠道」——ToB 销售的渠道开发实战',
    category: '销售打法 · 渠道经营',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'marketing'],
    tags: ['渠道开发', 'ICP画像', '四步开发', '优先级矩阵', '时间块管理', '僵尸客户淘汰'],
    rating: 4.6,
    cover: '#2E6B8A',
    intro: '温伯格在这本书里把「渠道」重新定义为「你的客户分布在谁那里」——不是只有代理商才是渠道，行业协会、技术伙伴、客户推荐、线上社区都是渠道。全书配套 ICP 画像表、四步渠道开发流程、优先级矩阵、时间块管理表、每周复盘表、僵尸客户淘汰判断表。它解决的是「销售每天跑客户但线索质量越来越差」的问题——不是你跑得不够快，是你没选对跑的方向。',
    meta: {
      publisher: '圣智学习（Cengage，2024）',
      role: '一线销售 / 渠道经理 / 想从「跑客户」升级到「管渠道」的销售',
      date: '2026年9月'
    },
    stats: [
      { num: '4', label: '步渠道开发' },
      { num: '6', label: '个实战工具' },
      { num: '1', label: '张优先级矩阵' },
      { num: '1', label: '套时间块管理' }
    ],
    proposition: '你不是在「跑客户」，你是在「设计你的渠道」——方向错了，跑得再快也到不了。'
  },
  {
    id: 'trusted-advisor',
    title: '可信赖顾问',
    author: '大卫·梅斯特 / 查尔斯·格林 / 罗伯特·加弗德',
    subtitle: '信任——销售的终极货币',
    category: '客户经营 · 信任建立',
    track: 'account',
    relatedTracks: ['account', 'sales-craft'],
    tags: ['信任等式', '信任五步', '倾听层级', '问题界定', '重建信任', '顾问式销售'],
    rating: 4.9,
    cover: '#1F4E5F',
    intro: '梅斯特等人把「信任」从一个抽象概念变成一个可测量的等式——Trust = (Credibility + Reliability + Intimacy) / Self-Orientation。全书配套信任五步流程卡、倾听层级评估表、信任层次判断表、问题界定模板、重建信任四步卡。它解决的是「销售讲产品客户不买账」的根因——客户不信任你，产品再好也没用。政企销售尤其需要：客户采购周期长、决策人多、风险高，信任是唯一能穿越这些障碍的通行证。',
    meta: {
      publisher: '机械工业出版社（2024.05）',
      role: '大客户销售 / 政企销售 / 客户成功 / 想从「推销」升级到「顾问」的人',
      date: '2026年9月'
    },
    stats: [
      { num: '1', label: '个信任等式' },
      { num: '5', label: '步信任流程' },
      { num: '4', label: '层倾听层级' },
      { num: '3', label: '层信任层次' },
      { num: '6', label: '个实战工具' }
    ],
    proposition: '客户买的不是你的产品，是「按你说的来」的信任。而信任是可以设计和训练的。'
  },
  {
    id: '52-sales-management-tips',
    title: '52条销售管理秘诀',
    author: '史蒂文·罗森（Steven Rosen）',
    subtitle: '销售管理者的 52 条实战法则（仅英文原版）',
    category: '团队管理 · 销售管理',
    track: 'leadership',
    relatedTracks: ['leadership', 'sales-craft'],
    tags: ['销售管理', '52条法则', '时间分配', '过程指标', '1对1辅导', '陪访记录', '潜力评估', '淘汰决策'],
    rating: 4.6,
    cover: '#4A6B8A',
    intro: '罗森把销售管理拆成 52 条可操作的法则，覆盖六个维度——自我管理、过程管理、团队辅导、招聘培训、团队文化、自我提升。每条法则配一个实战工具：时间分配自检表、过程指标看板、1对1辅导流程卡、现场陪访记录表、销售潜力四问、团队淘汰决策表。它解决的是「销售管理者凭经验管团队」的问题——管理是有方法的，而且这些方法是可以被拆成 checklist 来执行的。',
    meta: {
      publisher: 'John Wiley & Sons（2023，仅英文原版）',
      role: '销售管理者 / 销售总监 / 新任 manager / 想系统学销售管理的人',
      date: '2026年9月'
    },
    stats: [
      { num: '52', label: '条管理法则' },
      { num: '6', label: '个维度' },
      { num: '6', label: '个实战工具' },
      { num: '1', label: '张淘汰决策表' }
    ],
    proposition: '销售管理不是「靠感觉」，是「把 52 件事拆成 checklist，一件一件做对」。'
  },
  {
    id: 'advantage',
    title: '优势',
    author: '马库斯·白金汉（Marcus Buckingham）',
    subtitle: '凝聚领导团队 · 建立明确性 · 传达明确性 · 强化明确性',
    category: '团队管理 · 领导力',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy'],
    tags: ['优势', '凝聚领导团队', '明确性四问', '传达检查', '强化行动', '角色分布', '白金汉'],
    rating: 4.8,
    cover: '#3D5A80',
    intro: '白金汉继《首先，打破一切常规》《现在，发现你的优势》之后的领导力专著，提出领导者的四大原则：凝聚领导团队、建立明确性、传达明确性、强化明确性。全书配套凝聚领导团队自检表、明确性四问诊断、传达明确性检查表、强化明确性行动表、优势识别反馈卡、团队角色分布图。它解决的是「领导者天天做决策但团队不买账」的根因——不是团队执行力差，是领导者没有把「明确性」这件事做好。',
    meta: {
     publisher: '哈佛商业评论出版社（Harvard Business Review Press，2025）',
      role: '企业管理者 / 团队领导者 / 想让团队「说一不二」的 leader',
      date: '2026年9月'
    },
    stats: [
      { num: '4', label: '项领导原则' },
      { num: '6', label: '个实战工具' },
      { num: '1', label: '张角色分布图' },
      { num: '1', label: '套明确性四问' }
    ],
    proposition: '领导力的终极检验不是「团队听你的」，是「团队在你不在的时候还能做出对的决定」。'
  },
  {
    id: 'multipliers',
    title: '成为乘法领导者',
    author: '莉兹·怀斯曼（Liz Wiseman）',
    subtitle: '让团队产出 > 人数 × 人均能力',
    category: '团队管理 · 领导力',
    track: 'leadership',
    relatedTracks: ['leadership', 'strategy'],
    tags: ['乘法领导', '五法则', '人才吸引者', '解放者', '激励者', '讨论发起者', '培养者'],
    rating: 4.9,
    cover: '#2E4A6F',
    intro: '怀斯曼通过对 150+ 位管理者的对比研究，发现两类领导者：除法领导者（团队产出 = 人数 × 人均能力）和乘法领导者（团队产出 > 人数 × 人均能力）。乘法领导者有五个法则：人才吸引者、解放者、激励者、讨论发起者、培养者。全书配套人才吸引者自检表、解放者行为清单、激励者提问卡、讨论发起者流程卡、培养者反馈表、乘法效应评估表。它解决的是「管理者自己累死了但团队长不大」的问题——你不是不够努力，是你的领导方式在限制团队的上限。',
    meta: {
      publisher: '奥赖利媒体（O\'Reilly Media，2024 第 2 版）',
      role: '团队领导者 / 业务负责人 / 想让团队「青出于蓝」的管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '5', label: '个乘法法则' },
      { num: '6', label: '个实战工具' },
      { num: '2', label: '类领导风格' },
      { num: '150+', label: '个管理者研究样本' }
    ],
    proposition: '乘法领导者不是「更努力的管理者」，是「让团队在你面前变聪明的人」。'
  },
  {
    id: 'team-dysfunctions',
    title: '团队协作的五大障碍',
    category: '团队管理 · 协作障碍',
    author: '帕特里克·兰西奥尼（Patrick Lencioni）',
    publisher: '中信出版社（原版 Jossey-Bass，2002）',
    year: 2010,
    track: 'leadership',
    relatedTracks: ['leadership'],
    tags: ['团队协作', '五大障碍', '信任', '冲突', '投入', '责任', '结果'],
    rating: 4.8,
    cover: '#8B5CF6',
    intro: '兰西奥尼用一个虚构的寓言故事开场——决策科技公司空降一位 57 岁的 CEO 凯瑟琳，她要面对的是一个「有最好的技术、最强的董事会、最多的资金，却连客户都留不住」的高管团队。她没有抓业绩，没有换人，没有空降流程，她只做了一件事：把团队协作的五大障碍找出来，从最底层开始拆。五大障碍像多米诺骨牌一样层层递进：缺乏信任 → 恐惧冲突 → 缺乏投入 → 逃避责任 → 无视结果。全书配套团队五大障碍评估表、个人背景分享引导卡、TKI 冲突模式工具、低风险激进决策卡、同事责任表、集体成就奖励制度、每周团队健康检查、反销售文化自查表。它解决的是「团队明明每个人都想把事做成，但就是做不成」的问题。',
    meta: {
      publisher: '中信出版社（原版 Jossey-Bass，2002）',
      role: '区域负责人 / HRBP / 团队核心成员 / 想让团队从「假性和谐」变成「真协作」的人',
      date: '2026年9月'
    },
    stats: [
      { num: '5', label: '个障碍' },
      { num: '8', label: '个实战工具' },
      { num: '4', label: '部分结构' },
      { num: '15', label: '题评估问卷' }
    ],
    proposition: '团队协作不是 complicated（复杂），是 hard（难）——因为它需要你先放下 ego，先暴露弱点，先承认「我不知道」。'
  },
  {
    id: 'first-break-all-rules',
    title: '首先，打破一切常规',
    category: '团队管理 · 优势管理',
    author: '马库斯·白金汉（Marcus Buckingham）/ 柯特·柯夫曼（Curt Coffman）',
    publisher: 'Simon & Schuster（1999）',
    year: 1999,
    track: 'leadership',
    relatedTracks: ['leadership'],
    tags: ['盖洛普', '12问', 'talent', '优势管理', '打破常规', '管理常识革命'],
    rating: 4.9,
    cover: '#F59E0B',
    intro: '白金汉和柯夫曼这本书是盖洛普花了 25 年、访谈了 8 万多名经理人之后写出来的。书的全名是《First, Break All the Rules: What the Worlds Greatest Managers Do Differently》。副标题才是重点——「全球最杰出的经理人做对了什么」。他们发现：杰出经理人并没有标准化的管理风格，他们唯一共有的是他们「打破的常规」一样多。全书配套团队敬业度 12 问、talent 识别卡、岗位 fit 评估表、优势清单、结果导向任务卡、长板管理自检表。它解决的是「管理不是让员工更努力，是让员工发挥出更多才能」的问题。',
    meta: {
      publisher: 'Simon & Schuster（1999）',
      role: '区域负责人 / HRBP / 想从「管人」转向「赋能」的管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '4', label: '把钥匙' },
      { num: '6', label: '个实战工具' },
      { num: '12', label: '个敬业度问题' },
      { num: '80000+', label: '个经理人访谈' }
    ],
    proposition: '管理不是关于「让员工更努力」，是关于「让员工发挥出更多的才能」。而才能不是被「开发」出来的，是被「发现」的。'
  },
  {
    id: 'now-discover-your-strengths',
    title: '现在，发现你的优势',
    category: '个人成长 · 优势识别',
    author: '马库斯·白金汉（Marcus Buckingham）/ 唐纳德·克利夫顿（Donald O. Clifton）',
    publisher: 'Free Press（2001）',
    year: 2001,
    track: 'leadership',
    relatedTracks: ['leadership'],
    tags: ['StrengthsFinder', '34个天赋主题', '优势签名', 'talent', '盖洛普'],
    rating: 4.8,
    cover: '#10B981',
    intro: '白金汉和克利夫顿这本书的核心命题比「打破常规」更进一步——不是「不要补短板」，而是「你根本不知道自己的长板有多长」。盖洛普花了 25 年、测了 200 多万人，发现一个人的卓越不是「克服缺点」的结果，是「把天赋发挥到极致」的结果。34 个天赋主题分四大类：执行力、影响力、关系建设、战略思维。每个人最靠前的 5 个主题就是他的「优势签名」——独一无二。全书配套 StrengthsFinder 测试引导卡、天赋主题速查卡、优势签名表、岗位 fit 评估表、能量时刻记录表、优势对话卡。它解决的是「怎么让每个人在做自己最擅长的事的同时，把事做成」的问题。',
    meta: {
      publisher: 'Free Press（2001）',
      role: '区域负责人 / HRBP / 想认识自己和团队优势的管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '34', label: '个天赋主题' },
      { num: '6', label: '个实战工具' },
      { num: '2000000+', label: '个受访者' },
      { num: '4', label: '大分类' }
    ],
    proposition: '你的优势不是「你比别人做得好的事」，是「你做这件事的时候，比做别的事更轻松、更持久、更享受」。'
  },
  {
    id: 'ask-right-questions',
    title: '问对问题，做对事',
    category: '领导 · 提问式领导力',
    author: '迈克尔·马奎特（Michael Marquardt）',
    publisher: '中信出版社（原版 Jossely-Bass，2008）',
    year: 2010,
    track: 'leadership',
    relatedTracks: ['leadership', 'mindset'],
    tags: ['提问式领导力', '沟通', '五种问题类型', '决策前三问', '提问型文化'],
    rating: 4.7,
    cover: '#2563EB',
    intro: '马奎特花了二十五年、访谈几十位成功领导者后发现：他们成功的关键不是「有远见」「敢拍板」「会激励」，而是「勤于制造发问机会，并懂得在正确的时间提出正确的问题」。全书配套五种问题类型速查卡、决策前三问卡、会议提问节奏模板、团队提问规范、管理者提问自评表、战略挑战环节。它解决的是「管理者自动切换到给答案模式，团队越来越依赖你，你越来越累」的问题。',
    meta: {
      publisher: '中信出版社（原版 Jossely-Bass，2008）',
      role: '区域负责人 / 团队负责人 / 想从「管答案」转向「管问题」的管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '5', label: '种问题类型' },
      { num: '6', label: '个实战工具' },
      { num: '25', label: '年研究周期' },
      { num: '4', label: '层提问价值' }
    ],
    proposition: '提问不是示弱，恰恰相反——能问出好问题的人，才敢承认自己不知道，也才配让团队把真话讲出来。'
  },
  {
    id: 'mindset-dweck',
    title: '终身成长',
    author: '[美] 卡罗尔·德韦克（Carol S. Dweck）',
    subtitle: '成长型思维视角导读',
    category: '心智模式 · 成长哲学',
    track: 'mindset',
    relatedTracks: ['mindset', 'leadership', 'sales-craft'],
    tags: ['成长型思维', '固定型思维', '能力观', '失败观', '大脑可塑性', '自我对话', '反馈机制'],
    rating: 4.8,
    cover: '#6B46C1',
    intro: '德韦克花了数十年追踪学生、运动员、管理者和CEO，发现人与人之间最大的分野不在能力，而在对能力的信念——认为能力是固定的（固定型思维），还是可以培养的（成长型思维）。这本书把「能力」从天生标签还原成可塑过程，把「失败」从身份判定改写为数据反馈。对带团队的管理者，它的价值在于：你对能力的信念，会原封不动地传递给团队——你相信谁能长，谁就真的能长。',
    meta: {
      publisher: '中信出版社（原版 Mindset，2006）',
      role: '管理者 / 团队 leader / 想改变团队能力观的人',
      date: '2026年9月'
    },
    stats: [
      { num: '2', label: '种思维模式' },
      { num: '10', label: '年追踪研究' },
      { num: '4', label: '大应用场景' },
      { num: '1', label: '条核心指令' }
    ],
    proposition: '你对能力的信念，就是你给团队下的最大指令——相信能力是固定的，团队就把风险规避当智慧；相信能力可以培养，团队才敢把挑战当机会。'
  },
  {
    id: 'the-book-of-elon',
    title: '马斯克传',
    author: '[美] 阿什利·万斯（Ashlee Vance）',
    subtitle: '极端执行与第一性原理视角导读',
    category: '创业 · 极端执行',
    track: 'strategy',
    relatedTracks: ['strategy', 'mindset', 'leadership'],
    tags: ['马斯克', '第一性原理', '极端执行', '特斯拉', 'SpaceX', '创业思维', '风险承担', '物理视角'],
    rating: 4.7,
    cover: '#DC2626',
    intro: '万斯花了 eighteen 个月贴身跟访马斯克，写下了这本目前最接近马斯克真实思维轨迹的传记。它不是成功学——马斯克多次把公司推到破产边缘，也多次把不可能的事做成。全书最值得管理者读的，不是「他有多牛」，而是「他怎么想问题」：把一切拆到物理第一性原理，用「十倍好」替代「百分之十好」，在别人算成本的地方问「这件事的底层成本是多少」。对 ToB 管理者和销售 leader，它是一面镜子——你敢不敢把「行业惯例」拆开来看，里面到底有多少是必须的？',
    meta: {
      publisher: '中信出版社（原版 Elon Musk，2015）',
      role: '创业者 / 战略负责人 / 想挑战「行业惯例」的管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '家千亿美元公司' },
      { num: '18', label: '个月贴身跟访' },
      { num: '2', label: '次推到破产边缘' },
      { num: '1', label: '套底层思维法' }
    ],
    proposition: '马斯克的底层逻辑只有一条：把一切拆到物理定律，然后按定律重新设计。行业惯例不是定律，只是上一轮的次优解——你敢不敢拆开来看？'
  },
  // —— 崔建中《价值型销售》理论篇 + 策略篇（同一方法论 series: 'value-selling'）——
  {
    id: 'value-selling-theory',
    title: '价值型销售·理论篇',
    author: '崔建中',
    subtitle: '销售技能与价值创造视角导读',
    category: '销售方法 · 价值创造',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'account', 'mindset'],
    series: 'value-selling',
    tags: ['价值型销售', '价值创造公式', '参照系', '价值创造器', 'MEN 模型', '五大流程', '绩效改善', 'B2B 销售'],
    rating: 4.8,
    cover: '#B45309',
    intro: '崔建中的价值型销售是国内 B2B 销售方法论的代表作之一，它把销售从「说服客户买我的东西」重新定义为「帮客户创造并认知价值」。成交公式是（产品贡献的价值 ＋ 销售人员贡献的价值）× 客户认知 － 客户成本 ＞ 0——产品与成本是加数，客户认知是乘数，而乘数才是销售唯一能大幅撬动的杠杆。理论篇（技能篇）给出从一条线索到一张合同的五个动作阶段：匹配线索、转化商机、引导期望、创造价值、推进订单，每一阶段都配有本阶段工作任务与常见错误清单。它最大的价值，是把销售能力从个人悟性变成可观察、可记录、可复盘的动作序列，也因此成为管理者带团队真正的抓手。',
    meta: {
      publisher: '北京时代华文书局（2018 初版）',
      role: '销售负责人 / 一线销售 / 带销售团队的区域经理',
      date: '2026年9月'
    },
    stats: [
      { num: '5', label: '大流程阶段' },
      { num: '6', label: '个实战工具' },
      { num: '4', label: '模块 技能/策略/经营/管理' },
      { num: '40+', label: '个行业验证' }
    ],
    proposition: '客户不是在买你的产品，是在买你能帮他创造、并且让他「看见」的那份价值——你唯一能大规模撬动的杠杆，是客户认知这个乘数，而不是价格这个加数。'
  },
  {
    id: 'value-selling-strategy',
    title: '价值型销售·策略篇',
    author: '崔建中',
    subtitle: '策略销售模型视角导读',
    category: '销售策略 · 大订单',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'strategy', 'account'],
    series: 'value-selling',
    tags: ['策略销售', '策略销售模型', '单一销售目标 SSO', '单一采购目标 SPO', '采购影响者', '采购流程', '风险与优势', '大订单'],
    rating: 4.8,
    cover: '#7C2D12',
    intro: '大订单的本质是变化：周期长、角色多、变量多、随时可能翻盘。崔建中用「策略销售模型」把这种混乱结构化——六个订单变量（理想订单、我方资源、单一采购目标、采购流程、竞争对手、采购影响者），加上两个锚点（SSO 单一销售目标与定位）。书里那句「大订单销售就是个猜谜游戏，谜面是客户组织要买的东西，谜底是影响采购的每个角色个人想要的东西」，说清了这门手艺的全部难度。它最终给出的不是招数，是一套可管理的语言：位置、变量、覆盖、承诺；而策略的定义只有一句话——从当前位置走到替代位置的那条路径。',
    meta: {
      publisher: '北京时代华文书局（策略篇）',
      role: '大项目销售 / 售前顾问 / 销售总监 / 项目型团队管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '6', label: '大订单变量' },
      { num: '6', label: '个实战工具' },
      { num: '5', label: '类采购角色' },
      { num: '50+', label: '个行业验证' }
    ],
    proposition: '大订单不是打出来的，是算出来的——你要先知道自己在哪、要去哪、路上有谁，然后才有资格谈「努力」。'
  },
  {
    id: 'marketing-war',
    title: '商战（经典重译版）',
    author: '（美）艾·里斯、杰克·特劳特',
    subtitle: '竞争定位视角导读',
    category: '竞争定位 · 商战',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['定位', '商战', '竞争战略', '四种战略形式', '侧翼战', '包围战', '游击战', '防御战'],
    rating: 4.9,
    cover: '#DC2626',
    intro: '《商战》是特劳特商战理论的系统阐述，把竞争战略拆成四种可操作的战略形式——防御战（市场领导者）、进攻战（挑战者）、侧翼战（寻找空白地带）、游击战（找到能守得住的小阵地）。书里那句「最好的防御是进攻」和「不要在领导者的优势位置与之硬碰」，至今仍是竞争决策的底层语法。它补的不是「怎么卖」，而是「在竞争格局里该站在哪、往哪打」。',
    meta: {
      publisher: '机械工业出版社',
      role: '品牌负责人 / 营销管理者 / 战略制定者',
      date: '2026年9月'
    },
    stats: [
      { num: '4', label: '战略形式' },
      { num: '11', label: '条商战原则' },
      { num: '3', label: '个竞争位' },
      { num: '200+', label: '个案例验证' }
    ],
    proposition: '商战不是产品之战，是认知之战——你要打的不是对手的工厂，是客户脑子里的那个「第一」。'
  },

  {
    id: 'simplicity',
    title: '简单的力量',
    author: '（美）杰克·特劳特、史蒂夫·里夫金',
    subtitle: '简单化沟通视角导读',
    category: '定位沟通 · 简化',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['简单化', '定位', '品类', '舍弃', '二元法则', '信息过载', '沟通效率'],
    rating: 4.7,
    cover: '#F59E0B',
    intro: '在信息过载的时代，「简单」不是美学选择，是竞争武器。特劳特在这本小册子里把「简单」拆成可执行的法则：品类可以被舍弃、信息必须削到只剩一个词、二元法则（老二最好的策略是做「 opposite of the leader 」）。书里用大量案例说明——在客户信息过载的环境里，越简单越容易被记住，越简单越容易被选择。',
    meta: {
      publisher: '机械工业出版社',
      role: '品牌经理 / 营销负责人 / 产品命名决策者',
      date: '2026年9月'
    },
    stats: [
      { num: '8', label: '简单化法则' },
      { num: '2', label: '条二元法则' },
      { num: '1', label: '个核心词' },
      { num: '30+', label: '个行业案例' }
    ],
    proposition: '在信息过载的时代，「简单」不是美，是生存——客户记不住你的产品，但能记住你代表的那个词。'
  },

  {
    id: 'what-is-strategy',
    title: '什么是战略',
    author: '（美）杰克·特劳特',
    subtitle: '定位战略视角导读',
    category: '战略经营 · 定位',
    track: 'strategy',
    relatedTracks: ['strategy', 'marketing', 'leadership'],
    tags: ['战略', '定位', '差异化', '运营配称', '战略定位', '特劳特', '竞争'],
    rating: 4.9,
    cover: '#1E40AF',
    intro: '特劳特把「战略」定义为「不是你做什么，而是你是什么」——战略是企业对外部机会与内部能力匹配后的那个「独一无二的定位」。这本书把战略拆成两层：定位（客户心智中的那个「第一」）+ 配称（让定位变成运营现实的全部动作）。书里那句「战略就是让企业所有运营活动环环相扣」，把战略从口号变成了可设计的系统。',
    meta: {
      publisher: '机械工业出版社',
      role: '企业经营者 / 战略负责人 / 业务一号位',
      date: '2026年9月'
    },
    stats: [
      { num: '2', label: '战略层次' },
      { num: '3', label: '个定位维度' },
      { num: '1', label: '个配称模型' },
      { num: '15', label: '个企业案例' }
    ],
    proposition: '战略不是一张 PPT 上的目标，是客户心智里那个「你代表什么」——其他一切运营都是让这个答案在现实中成立。'
  },

  {
    id: 'obvious',
    title: '显而易见（经典重译版）',
    author: '（美）杰克·特劳特',
    subtitle: '显而易见的营销视角导读',
    category: '营销诊断 · 显而易见',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['显而易见', '营销诊断', '七个检查点', '常识', '差异化', '品类', '特劳特'],
    rating: 4.6,
    cover: '#059669',
    intro: '《显而易见》是一本「营销体检手册」——特劳特给出七个检查点，帮你判断你的营销方案是不是「看起来对、实际上无效」。核心观点：在竞争泛滥的时代，真正有效的方案往往是「显而易见的」——客户为什么买你、你代表什么、你的差异化在哪，这些问题的答案不应该需要市场调研公司来告诉你。书里那句「营销方案如果不够显而易见，就是无效的」，至今仍是营销人最好的自检工具。',
    meta: {
      publisher: '机械工业出版社',
      role: '营销负责人 / 品牌经理 / 企业经营者',
      date: '2026年9月'
    },
    stats: [
      { num: '7', label: '个检查点' },
      { num: '3', label: '个核心问题' },
      { num: '1', label: '个自检框架' },
      { num: '20+', label: '个行业案例' }
    ],
    proposition: '一个营销方案如果不够显而易见，就一定是无效的——客户不应该需要「解释」才能知道你代表什么。'
  },

  {
    id: 'repositioning',
    title: '重新定位（经典重译版）',
    author: '（美）杰克·特劳特、史蒂夫·里夫金',
    subtitle: '重新定位视角导读',
    category: '竞争定位 · 重新定位',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['重新定位', '竞争', '品类', '老品牌翻新', '新品牌', '定位调整', '特劳特'],
    rating: 4.7,
    cover: '#7C3AED',
    intro: '市场在变，定位也必须变——但「变」不是拍脑袋的创意，是有纪律的重新定位。特劳特在这本书里把「重新定位」拆成两种场景：老品牌需要翻新（承认现实、找到新支点）、新品牌需要避开老大的锋芒（找到自己的「第一」）。书里那句「重新定位不是改变产品，是改变客户脑子里的那个认知」，是存量竞争时代最实用的竞争语法。',
    meta: {
      publisher: '机械工业出版社',
      role: '品牌负责人 / 营销管理者 / 创业者',
      date: '2026年9月'
    },
    stats: [
      { num: '2', label: '重新定位场景' },
      { num: '5', label: '个翻新步骤' },
      { num: '3', label: '个避坑原则' },
      { num: '12', label: '个案例验证' }
    ],
    proposition: '市场变了，定位就得跟着变——但变的不是产品，是客户脑子里那个「你代表什么」的答案。'
  },

  {
    id: 'different',
    title: '与众不同（珍藏版）',
    author: '（美）杰克·特劳特、史蒂夫·里夫金',
    subtitle: '差异化定位视角导读',
    category: '竞争定位 · 差异化',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'sales-craft'],
    tags: ['差异化', '与众不同', '定位', '品类', '特劳特', '竞争优势', '独特性'],
    rating: 4.8,
    cover: '#DB2777',
    intro: '在同质化竞争的年代，「与众不同」不是口号，是生存前提。特劳特在这本书里把「差异化」拆成可验证的维度：你代表什么（品类）、你有什么不同（独特性）、客户为什么选你（理由）。书里那句「没有差异化，你就是在比价格——而价格战里只有一个人能赢」，至今仍是营销人最好的防御武器。',
    meta: {
      publisher: '机械工业出版社',
      role: '品牌负责人 / 营销管理者 / 产品负责人',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '差异化维度' },
      { num: '5', label: '个差异化方法' },
      { num: '1', label: '个核心判断' },
      { num: '18', label: '个行业案例' }
    ],
    proposition: '没有差异化的品牌不是品牌，是价格标签——客户记住的永远是那个「不一样」的，不是那个「都一样」的。'
  },

  {
    id: 'ten-trout-tips',
    title: '特劳特营销十要',
    author: '（美）杰克·特劳特',
    subtitle: '营销十项原则视角导读',
    category: '营销方法论 · 十项原则',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'leadership'],
    tags: ['特劳特', '营销十要', '定位', '品类', '差异化', '命名', '包装', '广告'],
    rating: 4.6,
    cover: '#0EA5E9',
    intro: '特劳特把三十多年的营销实战浓缩成十条原则——从「最重要的决策是定位」到「不要试图满足所有人」，每一条都是踩过无数坑之后的结论。这本书不是理论著作，是一本「营销人自检清单」——十条原则逐条对照，你会发现很多「看起来对」的营销动作，其实从第一条就错了。',
    meta: {
      publisher: '机械工业出版社',
      role: '营销负责人 / 品牌经理 / 创业者',
      date: '2026年9月'
    },
    stats: [
      { num: '10', label: '条营销原则' },
      { num: '1', label: '个核心框架' },
      { num: '5', label: '个常见误区' },
      { num: '25', label: '个行业案例' }
    ],
    proposition: '营销不是创意比拼，是纪律比拼——十项原则就是营销的纪律清单，少一条就可能全盘皆输。'
  },

  {
    id: 'big-brand-big-problem',
    title: '大品牌大问题',
    author: '（美）杰克·特劳特',
    subtitle: '大品牌战略诊断视角导读',
    category: '品牌战略 · 诊断',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['大品牌', '品牌诊断', '定位稀释', '品牌延伸', '品类衰退', '特劳特', '战略聚焦'],
    rating: 4.5,
    cover: '#F97316',
    intro: '大品牌的最大问题不是竞争对手，是自己的惯性。特劳特在这本书里诊断了大品牌的典型症状——品牌延伸稀释定位、产品线过宽模糊品类、成功之后忘了「你代表什么」。书里用大量案例说明：大品牌不是不会犯错，是犯了错之后很难掉头——而掉头的能力，恰恰是品牌能否穿越周期的关键。',
    meta: {
      publisher: '机械工业出版社',
      role: '品牌负责人 / 企业经营者 / 大品牌管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '4', label: '个典型症状' },
      { num: '3', label: '个诊断维度' },
      { num: '6', label: '个翻新案例' },
      { num: '1', label: '个自检框架' }
    ],
    proposition: '大品牌最大的问题不是对手太强，是自己忘了「你代表什么」——一旦忘了，再大的品牌也只是一堆产品的集合。'
  },

  {
    id: 'life-positioning',
    title: '人生定位',
    author: '（美）艾·里斯、杰克·特劳特',
    subtitle: '个人定位视角导读',
    category: '个人定位 · 职业发展',
    track: 'mindset',
    relatedTracks: ['mindset', 'strategy', 'leadership'],
    tags: ['人生定位', '个人品牌', '职业发展', '定位', '里斯', '特劳特', '自我认知'],
    rating: 4.4,
    cover: '#8B5CF6',
    intro: '定位不只是商业概念，也是人生概念。里斯和特劳特把定位理论延伸到个人职业发展中：你不是在「找工作」，你是在「给自己定位」——别人提到你时，那个词是什么？这本书把个人定位拆成可操作的步骤：找到你的独特性、找到你的品类、找到你的传播方式。书里那句「你不是在推销自己，你是在让别人知道你代表什么」，对每个职场人都适用。',
    meta: {
      publisher: '机械工业出版社',
      role: '职场人 / 团队管理者 / 职业规划者',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '个定位步骤' },
      { num: '4', label: '个自检问题' },
      { num: '1', label: '个定位画布' },
      { num: '50+', label: '个职业场景' }
    ],
    proposition: '你不是在找工作，你是在给自己定位——别人提到你时，那个词应该是什么？'
  },

  {
    id: 'two-hour-brand',
    title: '2小时品牌素养（第3版）',
    author: '邓德隆',
    subtitle: '品牌战略视角导读',
    category: '品牌战略 · 素养',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['品牌素养', '定位理论', '邓德隆', '特劳特中国', '品牌战略', '品类', '竞争'],
    rating: 4.7,
    cover: '#10B981',
    intro: '邓德隆是特劳特中国公司的合伙人，把定位理论在中国企业做了大量实践后，写了这本「2小时品牌素养」——一本写给企业经营者的品牌战略入门书。核心观点：品牌不是 Logo 和广告，品牌是「品类代表」——消费者用品牌指代品类，企业用品牌占据品类。书里把品牌战略拆成三个层次：品类洞察→定位选择→品牌打造，每一层都有中国企业的真实案例。',
    meta: {
      publisher: '机械工业出版社',
      role: '企业经营者 / 品牌负责人 / 营销管理者',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '个品牌层次' },
      { num: '8', label: '个中国企业案例' },
      { num: '1', label: '个品牌战略模型' },
      { num: '2', label: '小时可读完' }
    ],
    proposition: '品牌不是广告打出来的，是「品类代表」——消费者不是在买品牌，是在用品牌指代品类。'
  },

  {
    id: 'boardroom-war',
    title: '董事会里的战争',
    author: '（美）艾·里斯、劳拉·里斯',
    subtitle: '董事会战略视角导读',
    category: '战略经营 · 董事会',
    track: 'strategy',
    relatedTracks: ['strategy', 'marketing', 'leadership'],
    tags: ['董事会', '战略决策', '品类', '里斯', '品牌', '竞争', '战略聚焦'],
    rating: 4.6,
    cover: '#4F46E5',
    intro: '董事会是企业战略决策的最高战场，而里斯在这本书里指出：董事会里最常见的失败不是「战略选错了」，而是「没有战略」——大家在讨论产品、价格、渠道，却没人问「我们代表什么品类」。书里把董事会战略决策拆成三个问题：品类是否清晰、定位是否明确、品牌是否代表品类——这三个问题回答不清楚，董事会的所有讨论都是战术层面的无效忙碌。',
    meta: {
      publisher: '机械工业出版社',
      role: '企业经营者 / 董事会成员 / 战略负责人',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '个董事会问题' },
      { num: '5', label: '个战略决策维度' },
      { num: '10+', label: '个董事会案例' },
      { num: '1', label: '个战略自检框架' }
    ],
    proposition: '董事会里最大的失败不是战略选错了，而是根本没有战略——大家在讨论战术，却没人问「我们代表什么」。'
  },

  {
    id: 'focus',
    title: '聚焦',
    author: '（美）艾·里斯',
    subtitle: '聚焦战略视角导读',
    category: '战略经营 · 聚焦',
    track: 'strategy',
    relatedTracks: ['strategy', 'marketing'],
    tags: ['聚焦', '品类', '里斯', '战略聚焦', '舍弃', '品牌', '差异化', '定位'],
    rating: 4.8,
    cover: '#0D9488',
    intro: '里斯在这本书里把「聚焦」从一个建议变成了战略核心：在品类泛滥的时代，企业最大的风险不是做不够，而是做太多——产品线太宽、品牌太多、目标客户太散。书里那句「聚焦不是让你只做一件事，是让你只代表一个品类」，把聚焦从战术动作提升到了战略高度。书中用大量案例说明：失去聚焦的品牌，最终都会被品类冠军取代。',
    meta: {
      publisher: '机械工业出版社',
      role: '企业经营者 / 品牌负责人 / 战略制定者',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '个聚焦层次' },
      { num: '5', label: '个失去聚焦的信号' },
      { num: '15+', label: '个聚焦/分散案例' },
      { num: '1', label: '个聚焦诊断模型' }
    ],
    proposition: '聚焦不是让你少做事，是让你只代表一个品类——一旦你代表一切，你就什么都不代表。'
  },

  {
    id: 'origin-brand',
    title: '品牌的起源',
    author: '（美）艾·里斯、劳拉·里斯',
    subtitle: '品牌起源视角导读',
    category: '品牌战略 · 起源',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['品牌起源', '品类', '里斯', '品牌战略', '第一', '定位', '品类创新', '品牌打造'],
    rating: 4.8,
    cover: '#BE123C',
    intro: '里斯在这本书里回答了一个根本问题：品牌是怎么诞生的？答案是——品牌不是企业创造的，是品类分化出来的。书里那句「品牌不是打造出来的，是品类分化出来的」，颠覆了「品牌是策划出来的」的常识。书中用大量商业案例说明：每一个伟大品牌背后，都有一个品类创新的故事——可口可乐代表可乐品类，iPhone 代表智能手机品类，而品牌只是品类的旗帜。',
    meta: {
      publisher: '机械工业出版社',
      role: '品牌负责人 / 创业者 / 企业经营者',
      date: '2026年9月'
    },
    stats: [
      { num: '1', label: '个核心观点' },
      { num: '5', label: '个品类分化规律' },
      { num: '20+', label: '个品牌起源案例' },
      { num: '1', label: '个品牌打造模型' }
    ],
    proposition: '品牌不是策划出来的，是品类分化出来的——先有品类，后有品牌，品牌只是品类的旗帜。'
  },

  {
    id: 'internet-rules',
    title: '互联网商规11条',
    author: '（美）艾·里斯、劳拉·里斯',
    subtitle: '互联网商规视角导读',
    category: '互联网营销 · 商规',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['互联网商规', '里斯', '品类', '定位', '品牌', '互联网', '商规', '数字化'],
    rating: 4.5,
    cover: '#6366F1',
    intro: '互联网改变了营销的执行方式，但没有改变营销的基本规律。里斯在这本书里给出了互联网时代的十一条商规——从「互联网不能替代品牌，只能加速品类分化」到「互联网上，第二名没有生存空间」。书里那句「互联网不是营销的革命，是营销的加速器」，是理解数字时代营销的关键框架。',
    meta: {
      publisher: '机械工业出版社',
      role: '数字营销负责人 / 电商负责人 / 互联网创业者',
      date: '2026年9月'
    },
    stats: [
      { num: '11', label: '条互联网商规' },
      { num: '3', label: '个核心洞察' },
      { num: '15+', label: '个互联网案例' },
      { num: '1', label: '个数字营销框架' }
    ],
    proposition: '互联网不是营销的革命，是营销的加速器——它加速了品类分化，但没有改变「品牌代表品类」的基本规律。'
  },

  {
    id: 'advertising-decline',
    title: '广告的没落 公关的崛起',
    author: '（美）艾·里斯、劳拉·里斯',
    subtitle: '公关崛起视角导读',
    category: '营销传播 · 公关',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy'],
    tags: ['广告没落', '公关崛起', '里斯', '品类', '品牌', '传播', '定位', '公关'],
    rating: 4.6,
    cover: '#EC4899',
    intro: '里斯在这本书里提出了一个颠覆性的观点：在信息过载的时代，广告的效力在衰减，而公关在崛起。原因很简单——广告是「自说自话」，而公关是「别人替你说」。书里那句「广告是品牌诞生时的催化剂，但品牌长大后必须靠公关」，把传播的重心从「买注意力」转移到了「赢得信任」。',
    meta: {
      publisher: '机械工业出版社',
      role: '品牌传播负责人 / 营销管理者 / PR 负责人',
      date: '2026年9月'
    },
    stats: [
      { num: '1', label: '个核心观点' },
      { num: '5', label: '个广告失效信号' },
      { num: '6', label: '个公关崛起策略' },
      { num: '12+', label: '个传播案例' }
    ],
    proposition: '广告是品牌诞生时的催化剂，但品牌长大后必须靠公关——没有人信任自己买的广告，但人人都相信别人说的。'
  },

  {
    id: 'category-strategy',
    title: '品类战略（十周年实践版）',
    author: '张云、王刚',
    subtitle: '品类战略实践视角导读',
    category: '战略经营 · 品类',
    track: 'strategy',
    relatedTracks: ['strategy', 'marketing', 'leadership'],
    tags: ['品类战略', '张云', '王刚', '特劳特中国', '品类', '定位', '十周年', '实践'],
    rating: 4.8,
    cover: '#16A34A',
    intro: '张云和王刚是特劳特中国公司的合伙人，把里斯的品类理论在中国企业做了大量实践后，提炼出「品类战略」的完整框架。这本书的核心观点：企业战略的核心不是「做什么产品」，而是「代表什么品类」——品类战略 = 品类洞察 + 定位选择 + 品类打造 + 品类扩张。十周年实践版补充了大量中国企业的真实案例，是理解定位理论在中国落地的最佳读本。',
    meta: {
      publisher: '机械工业出版社',
      role: '企业经营者 / 战略负责人 / 品牌负责人',
      date: '2026年9月'
    },
    stats: [
      { num: '4', label: '个品类战略步骤' },
      { num: '10+', label: '个中国企业案例' },
      { num: '1', label: '个品类战略模型' },
      { num: '10', label: '年实践验证' }
    ],
    proposition: '企业战略的核心不是「做什么产品」，而是「代表什么品类」——先有品类地位，后有品牌价值。'
  },

  {
    id: 'category-innovation',
    title: '品类创新：成为第一的终极战略',
    author: '张云',
    subtitle: '品类创新视角导读',
    category: '战略经营 · 创新',
    track: 'strategy',
    relatedTracks: ['strategy', 'marketing', 'leadership'],
    tags: ['品类创新', '张云', '成为第一', '品类', '定位', '里斯', '创新战略', '特劳特中国'],
    rating: 4.7,
    cover: '#0284C7',
    intro: '张云在这本书里把「品类创新」从一个营销概念提升为企业的终极战略。核心观点：在过剩经济时代，企业唯一的出路是「成为第一」——不是产品第一，而是品类第一。书里把品类创新拆成可操作的路径：发现新品类、定义新品类、占据新品类——每一个路径都有中国企业的真实案例。书里那句「在品类里做第一，比在产品里做第一重要一百倍」，是创业者和企业经营者最需要记住的一句话。',
    meta: {
      publisher: '机械工业出版社',
      role: '创业者 / 企业经营者 / 战略负责人 / 产品负责人',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '个品类创新路径' },
      { num: '15+', label: '个品类创新案例' },
      { num: '1', label: '个品类创新模型' },
      { num: '1', label: '个核心判断' }
    ],
    proposition: '在过剩经济时代，企业唯一的出路是成为第一——不是产品第一，是品类第一。在品类里做第一，比在产品里做第一重要一百倍。'
  },

  {
    id: 'challenger-sale',
    title: '挑战式销售',
    author: '马修·狄克逊（Matthew Dixon）/ 布伦特·亚当森（Brent Adamson） 著，唐兴通 徐欣 译',
    subtitle: 'B2B 复杂销售方法论导读',
    category: '挑战式销售 · 销售方法论',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'account', 'marketing'],
    tags: ['挑战者销售', 'B2B销售', '教说控', '白空间', '客户角色', '解决方案商', '复杂销售'],
    rating: 4.8,
    cover: '#E8453C',
    intro: '马修·狄克逊与布伦特·亚当森基于 6000 多名 B2B 销售的实证研究，把销售分成五种类型：挑战者、硬销者、需求满足者、顾问式、关系建立者。结果是：只有「挑战者」在复杂销售中持续赢。核心公式：客户只有在「现状的代价 > 换的成本」时才会行动。本书给出的是一套从「卖产品」到「改变认知」的完整打法——教、说、控三项技能，让销售从拼价格、拼关系的红海里跳出来。',
    meta: {
      publisher: '浙江教育出版社（中文版）· 原著名 The Challenger Sale',
      role: 'B2B 销售 / 销售管理者 / 大客户销售',
      date: '2026年9月'
    },
    stats: [
      { num: '5', label: '种销售类型' },
      { num: '3', label: '项核心技能' },
      { num: '6000+', label: '名销售样本' },
      { num: '4', label: '步实操框架' }
    ],
    proposition: '挑战者销售的本质不是卖产品，是改变客户对「现状」的认知——让客户看到「不换的代价」大于「换的成本」，然后他自己得出结论：必须换。'
  },

  // —— 2026 新出三本：增长 × 创新 读书会主线（2026-09-26）——
  {
    id: 'key-innovation',
    title: '关键创新：驱动企业增长的方法论',
    author: '张永军',
    subtitle: '创新-增长双螺旋视角导读',
    category: '创新增长 · 企业进化',
    track: 'strategy',
    relatedTracks: ['strategy', 'marketing', 'leadership'],
    tags: ['关键创新', '双螺旋模型', '五步法', '进化曲线', '创新力模型', '华为案例', '小米案例', 'AI 赋能'],
    rating: 4.8,
    cover: '#D97706',
    intro: '在 VUCA 时代，增长不是努力出来的，是创新结构出来的。张永军基于 20 余年研究与培训实践，把创新从「灵感」变成一门系统学科：上篇用「创新-增长双螺旋 DNA 模型」讲清企业进化法则，给出创新增长五步法与创新进化曲线（战略探索—产品验证—市场复制—管理优化—生态发展），并用华为、小米案例做全周期对照；下篇把创新拆成六大可训练能力——联想、观察、提问、分析、沟通、实践，再叠加 AI 对创新流程的加速。一句话：把「靠天吃饭的点子」换成「有组织的科学实践」。',
    meta: {
      publisher: '机械工业出版社（2026 年 5 月）',
      role: '企业管理层 / 战略与业务负责人 / 创新转型操盘手',
      date: '2026年9月'
    },
    stats: [
      { num: '2', label: '大模型 双螺旋+创新力' },
      { num: '5', label: '步创新增长引擎' },
      { num: '5', label: '段创新进化曲线' },
      { num: '6', label: '项创新核心能力' }
    ],
    proposition: '创新不是灵光一现，而是有组织、有步骤的科学实践——把创新嵌入增长结构，企业才有指数级增长的确定性。'
  },
  {
    id: 'wisdom-future',
    title: '智在未来：AI时代的企业创新与转型',
    author: '杨国安',
    subtitle: '数智革新杨五环 2.0 视角导读',
    category: 'AI 转型 · 组织升级',
    track: 'industry',
    relatedTracks: ['industry', 'strategy', 'leadership'],
    tags: ['杨五环', '数智革新', 'AI 转型', '组织升级', '产业重构', '变革领导力', '人机协同', '马化腾作序'],
    rating: 4.8,
    cover: '#4F46E5',
    intro: '面对 AI 浪潮，企业是被改变，还是创造改变？杨国安（腾讯高级管理顾问、杨三角理论原创者）以「杨五环 2.0」框架——数智科技、产业重构、战略布局、组织升级、变革领导力——深度调研 Manus、乐奇 Rokid、强脑科技、美图、美的、和睦家、理想、高途 8 家领军企业的 AI 实践，回答一个具体问题：AI 怎么从工具变成重构产业边界、催生新商业模式的「核心引擎」。马化腾作序，李想、竺兆江等联袂推荐。无论企业是 AI 原住民还是 AI 新移民，这是一张面向下一个五年的转型路线图。',
    meta: {
      publisher: '中信出版社（2026 年 6 月）',
      role: '企业一把手 / 数字化负责人 / AI 转型操盘手',
      date: '2026年9月'
    },
    stats: [
      { num: '5', label: '环方法论 杨五环 2.0' },
      { num: '8', label: '家领军企业案例' },
      { num: '5', label: '维 AI 落地通用路线图' },
      { num: '1', label: '句 从被改变到创造改变' }
    ],
    proposition: 'AI 不只是提效工具，而是重构产业与组织的新基建——先升级五环，再谈 AI 红利，否则你只是被 AI 改变的那个。'
  },
  {
    id: 'symbiotic-strategy',
    title: '共生战略：迈向智能生存的增长逻辑',
    author: '陈春花',
    subtitle: '从竞争到共生视角导读',
    category: '生态战略 · 智能生存',
    track: 'strategy',
    relatedTracks: ['strategy', 'industry', 'marketing'],
    tags: ['共生战略', '生态增长', '价值网络', 'VCEE 生态势能', '角色进化', '人机协同', '蜜雪冰城', '东鹏饮料'],
    rating: 4.9,
    cover: '#059669',
    intro: '越来越多企业发现：最大的对手不再是同行，而是一个更强大的生态系统。陈春花在这本书里给出系统回答——从竞争思维走向共生思维，从价值链走向价值网络，从企业增长走向生态增长。全书分认知、制定、落地三部分：认知上完成从「零和博弈」到「利他共生」的范式革命；制定上沿价值重构、角色进化（从链主到园丁）、生态势能（VCEE 四维图谱）三条路径展开；落地部分给出共生型组织的设计方法，配套生态位势能量表等工具。蜜雪冰城、飞鹤、东鹏饮料等数十家企业案例，共同验证了共生不是理念，是可以被设计的战略体系。',
    meta: {
      publisher: '机械工业出版社（2026 年 8 月）',
      role: '企业战略层 / 生态与伙伴体系负责人 / 经营者',
      date: '2026年9月'
    },
    stats: [
      { num: '3', label: '种共生战略类型' },
      { num: '4', label: '种实现方式' },
      { num: '4', label: '维 VCEE 生态势能' },
      { num: '30+', label: '家标杆企业案例' }
    ],
    proposition: '未来最具竞争力的企业，不一定拥有最多资源，而是能连接最多价值创造者——把「赢过对手」换成「与生态共长」，增长才有指数性。'
  },
  {
    id: 'zhineng-zengming',
    title: '智能：AI时代的商业、组织与战略的本质',
    author: '曾鸣',
    subtitle: '营销·销售管理视角导读',
    category: 'AI 战略 · 智能商业',
    track: 'strategy',
    relatedTracks: ['strategy', 'industry', 'leadership'],
    tags: ['智能商业', 'AI 战略', '智能复利', '黑洞效应', '一人千面', '共生智能体', '组织OS', '战略生成'],
    rating: 4.9,
    cover: '#0B1E3A',
    intro: '曾鸣继《智能商业》《智能战略》之后的集中思考，从第一性原理推演 AI 时代商业的底层操作系统。提出「智能复利」「黑洞效应」「60 分奇点」等概念，勾勒商业从「千人一面」到「一人千面」、组织从高效执行到共生智能体、战略从规划到生成的完整跃迁，并给出 AI 产业化三阶段的判断框架。',
    meta: {
      publisher: '中信出版集团（2026 年 6 月）',
      role: '企业战略层 / 销售管理者 / AI 转型操盘手',
      date: '2026年10月'
    },
    stats: [
      { num: '6', label: '章 底层框架' },
      { num: '3', label: '阶段 AI 产业化' },
      { num: '60分', label: '奇点 独立上岗' },
      { num: '1', label: '人千面 新范式' }
    ],
    proposition: 'AI 改变的不是某一个环节，而是整个企业系统的运行方式。相较于拥有一个好战略，更关键的是构建一套能不断生成好战略的机制。'
  },
  {
    id: 'master-negotiation',
    title: '掌控谈话',
    author: '克里斯·沃斯',
    subtitle: '销售/大客户谈判视角导读',
    category: '谈判 · 情绪与话术',
    track: 'account',
    relatedTracks: ['account', 'sales-craft', 'mindset'],
    tags: ['战术同理心', '标注', '校准问题', 'No 是前进', '阿克曼议价', '情绪优先', '共同认可标准'],
    rating: 4.9,
    cover: '#1F2A44',
    intro: 'FBI 前首席国际人质谈判专家克里斯·沃斯，用二十多年谈绑匪、谈劫机的实战经验，总结出一套反常识的谈判体系：人是被情绪驱动的动物，不是被理性驱动的计算机。 战术同理心、标注、校准问题、「No 是前进」、阿克曼议价——五组动作教你如何在情绪里把对话留住，从人质现场迁移到商务谈判桌。',
    meta: {
      publisher: '中国商业出版社（2021 年，原书 Never Split the Difference）',
      role: '大客户经理 / 销售管理者 / 需要说服与谈判的人',
      date: '2026年10月'
    },
    stats: [
      { num: '4', label: '条核心原则' },
      { num: '5', label: '组关键动作' },
      { num: '17', label: '步沟通地图' },
      { num: '1', label: '句核心认知' }
    ],
    proposition: '谈判桌上最值钱的不是话术，是在情绪里把对话留住的能力：把对方情绪标注出来、让对方自己叙述、用共同认可的标准收口——认知到位了，技巧自然跟上。'
  },
  {
    id: 'drive-motivation',
    title: '驱动力',
    author: '丹尼尔·平克',
    subtitle: '团队管理者·激励设计视角导读',
    category: '团队管理 · 内在驱动',
    track: 'leadership',
    relatedTracks: ['leadership', 'mindset', 'strategy'],
    tags: ['自主', '专精', '目的', '胡萝卜大棒', '过度理由效应', 'Type I / Type II', '心流'],
    rating: 4.8,
    cover: '#2D1B4E',
    intro: '趋势专家丹尼尔·平克用四十年激励研究颠覆传统：当奖励与惩罚都已失效，胡萝卜大棒正在悄悄降低绩效、扼杀创造力。 真正驱动人的是三大要素——自主、专精、目的；关键是先分清任务性质（Type I 创造力型 vs Type II 纪律型），再对症设计激励，让胡萝卜大棒用在刀刃上。',
    meta: {
      publisher: '中国人民大学出版社（2012 年，原书 Drive）',
      role: '团队管理者 / 销售主管 / 需要带团队的人',
      date: '2026年10月'
    },
    stats: [
      { num: '3', label: '大驱动要素' },
      { num: '2', label: '类任务分型' },
      { num: '2', label: '套思维系统' },
      { num: '40', label: '年激励研究' }
    ],
    proposition: '胡萝卜大棒不是永远错，而是配错了任务：越是创造力型工作，越要靠自主、专精、目的驱动；先分清 Type I 和 Type II，再谈激励怎么设计——动机对了，绩效自然跟上。'
  },
  {
    id: 'concise-expression',
    title: '概括力：三步学会精准表达',
    author: '山口拓朗',
    subtitle: '向上汇报/客户表达视角导读',
    category: '沟通表达 · 结构化',
    track: 'mindset',
    relatedTracks: ['mindset', 'sales-craft', 'leadership'],
    tags: ['收集信息', '整理信息', '传达信息', '主干枝叶', '结论先行', '四类提问', '一句话表达'],
    rating: 4.7,
    cover: '#0F3D3E',
    intro: '日本资深编辑、记者山口拓朗写给所有职场人的表达训练：概括力强，是能把「无论如何都要说的话」一句顶一百句地说出来。 收集—整理—传达三步法，配合主干—枝—叶结构、结论先行、四类提问，把「说不清」变成「一句话讲明白」，可读性极强、立刻能用。',
    meta: {
      publisher: '中信出版集团（2021 年）',
      role: '管理者 / 汇报者 / 客户沟通 / 需要讲清楚的人',
      date: '2026年10月'
    },
    stats: [
      { num: '3', label: '个核心步骤' },
      { num: '6', label: '个表达关键' },
      { num: '4', label: '类提问法' },
      { num: '3+', label: '级树形结构' }
    ],
    proposition: '概括力不是少说话，是先在心里走完「收集—整理—传达」三步，再把「无论如何都要说的那一句」放到最前面——重点靠结构说话，而不是靠篇幅说话。'
  },
  {
    id: 'sales-marketing-unity',
    title: '终结销售与营销之战',
    author: '科特勒 · 拉克哈姆 · 克里希纳斯瓦米',
    subtitle: '销售—营销协同视角导读',
    category: '组织协同 · 销售营销',
    track: 'marketing',
    relatedTracks: ['marketing', 'leadership', 'sales-craft'],
    tags: ['四级关系模型', '未定义到整合', '经济与文化双摩擦', '20 项诊断', '购买漏斗', '共享指标'],
    rating: 4.8,
    cover: '#3A2A0E',
    intro: '科特勒与「SPIN 销售」之父拉克哈姆联手回答一个老问题：销售队和营销队为什么总像凯普莱特与蒙太古家族一样互相对轰？ 他们把两部门的联结程度拆成四级——未定义、已定义、一致、整合，配上 20 项自评诊断和一张购买漏斗，帮你判断自己该停在哪一级、下一步往哪走。 依据：HBR《终结销售与营销之战》（R0607E）全文。',
    meta: {
      publisher: '《哈佛商业评论》重印本（2006 年，R0607E）',
      role: '市场负责人 / 销售负责人 / 需要打通两个部门的经营管理者',
      date: '2026年10月'
    },
    stats: [
      { num: '4', label: '种关系层级' },
      { num: '2', label: '类摩擦源' },
      { num: '20', label: '项诊断问卷' },
      { num: '1', label: '张购买漏斗' }
    ],
    proposition: '销售与营销之争，争的不是钱也不是人，是「联结的粒度」：先诊断现在停在哪一级，再判断该不该往上一级推——推得恰到好处才叫协同，推过头或推不足都是内耗。'
  },
  {
    id: 'future-marketing',
    title: '未来营销（转型营销 · Transformative Marketing）',
    author: 'V. 库马尔 · 科特勒',
    subtitle: '技术赋能营销视角导读',
    category: '数字营销 · 技术与未来',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'industry'],
    tags: ['营销 5.0 视角', '生成式 AI', '机器学习', '元宇宙', '物联网', '区块链', '客户行为转型', '人机洞察'],
    rating: 4.6,
    cover: '#12324A',
    intro: '科特勒与 V. 库马尔把「新时代技术」装进营销的底层：从生成式 AI、机器学习到元宇宙、物联网、机器人、无人机与区块链，逐章拆解它们如何重塑客户互动与营销策略。 核心不是「用了什么技术」，而是「客户行为正在转向哪里，该用哪种技术去接住」。 依据：英文原版目录与摘要整理（中译本《未来营销》），原文 Palgrave Macmillan 2024。',
    meta: {
      publisher: 'Palgrave Macmillan（Springer，2024，原书 383 页）',
      role: '市场负责人 / 数字化营销负责人 / 技术驱动型业务负责人',
      date: '2026年10月'
    },
    stats: [
      { num: '8', label: '项前沿技术' },
      { num: '5.0', label: '营销范式视角' },
      { num: '1', label: '条底层逻辑' },
      { num: 'AI', label: '贯穿主线' }
    ],
    proposition: '未来营销的分水岭不是有没有技术，而是有没有「人机洞察」：技术负责放大你读懂客户的能力，读不懂客户，堆再多 AI 也只是给旧打法换了更贵的皮。'
  },
  {
    id: 'marketing-5-0-capabilities',
    title: '营销 5.0 的八大核心能力',
    author: '科特勒（营销革命 5.0）',
    subtitle: '科特勒《营销革命 5.0》能力提炼 · 销售营销视角导读',
    category: '数字营销 · 能力框架',
    track: 'marketing',
    relatedTracks: ['marketing', 'strategy', 'industry'],
    tags: ['以人为本的技术', '数据驱动', '预测性营销', '情境化营销', '全渠道整合', '敏捷营销', '伦理与风险', '代际分化'],
    rating: 4.7,
    cover: '#173A5E',
    intro: '科特勒《营销革命 5.0》落到「一个组织该长出哪八块能力」：从营销 1.0 到 5.0 的演进逻辑、五大构成要素、三大数字化应用，加上代际分化与技术伦理两大挑战，归纳为八项可落地、可考核的能力。 依据：科特勒《营销革命 5.0》+ 知行商学研读整理。',
    meta: {
      publisher: '科特勒新营销系列（《营销革命 5.0：以人为本的技术》）',
      role: '市场 / 销售负责人 / 数字化营销团队',
      date: '2026年10月'
    },
    stats: [
      { num: '5', label: '个构成要素' },
      { num: '3', label: '类数字化应用' },
      { num: '4', label: '大落地挑战' },
      { num: '8', label: '项核心能力' }
    ],
    proposition: '营销 5.0 不是「多用了几个技术工具」，而是组织长出八块能力：读得懂数据、预测得动趋势、接得住情境、整合得了渠道、跑得起敏捷、分得清代际、控得住伦理、兜得住风险。'
  },
  {
    id: 'always-be-qualifying',
    title: 'Always Be Qualifying',
    author: 'Darius Lahoutifard',
    cover: '#1B4F72',
    category: '销售方法 · MEDDPICC 资格确认',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'account', 'mindset'],
    tags: ['MEDDPICC', '资格确认', '大客户销售', 'Champion', 'Economic Buyer', '决策流程'],
    rating: 4.4,
    intro: 'Amazon 畅销书（4.4★/265 评，146 页）。把 qualification 从「销售的直觉」变成「一套可重复的动作序列」：三个为什么（为什么买/为什么现在买/为什么跟我们买）+ MEDDPICC 七要素逐格拆 + ROI Pitch 收束。核心命题：Qualifying is closing——qualification 不是销售流程的第一步，而是贯穿始终的主线。 依据：公开摘要 + MEDDIC Academy + SellingSherpa 逐章摘要整理。',
    meta: {
      publisher: 'Amazon 畅销书（独立出版）',
      role: '销售 / 销售负责人 / 大客户销售',
      date: '2026年10月'
    },
    stats: [
      { num: '3', label: '个为什么' },
      { num: '7', label: '项要素' },
      { num: '11', label: '个章节' },
      { num: '4.4', label: '★评分' }
    ],
    proposition: 'Qualifying 不是销售流程的第一步，而是贯穿始终的主线——每一次客户接触都在回答「这个机会值不值得继续」，答不上来就不要往下走。'
  },
  {
    id: 'qualified-sales-leader',
    title: 'The Qualified Sales Leader',
    author: 'John McMahon',
    cover: '#6C3461',
    category: '销售领导力 · 教练式管理',
    track: 'leadership',
    relatedTracks: ['leadership', 'sales-craft', 'strategy'],
    tags: ['销售领导力', 'Coaching', 'MEDDPICC', 'A-player', '招聘', '教练节奏'],
    rating: 4.6,
    intro: '4.6★/1,525 评，348 页。作者 John McMahon 是唯一曾任 5 家上市公司 CRO 的人（PTC/Geo-Tel/Ariba/BladeLogic/BMC）。核心命题：Managing is not coaching——管理是看数字，教练是坐对面一个机会一个机会拆 MEDDPICC。三大支柱：qualification（诊断能力）+ coaching（教练能力）+ hiring（招聘能力）。 依据：公开摘要 + Bookey 逐章摘要 + Business Floss 完整总结整理。',
    meta: {
      publisher: '独立出版（Amazon）',
      role: '销售负责人 / 销售 leader / 区域负责人',
      date: '2026年10月'
    },
    stats: [
      { num: '5', label: '家上市公司 CRO' },
      { num: '3', label: '大支柱' },
      { num: '10', label: '个章节' },
      { num: '4.6', label: '★评分' }
    ],
    proposition: 'Managing is not coaching. 管理是盯着数字、开例会、看报表；教练是进房间、坐在桌子对面、一个机会一个机会地帮销售把 MEDDPICC 的每一格填实。'
  },
  {
    id: 'account-based-marketing',
    title: 'Account-Based Marketing',
    subtitle: 'The Definitive Handbook for B2B Marketers',
    author: 'Bev Burgess',
    cover: '#2E86AB',
    category: '营销增长 · ABM',
    track: 'marketing',
    relatedTracks: ['marketing', 'sales-craft', 'account'],
    tags: ['ABM', '账号化营销', 'ICP', 'TAL', 'smarketing', '个性化战役'],
    rating: 4.5,
    intro: '4.5★。Bev Burgess 是 ABM 领域的 leading practitioner 与 thought leader，这本书把过去十年 ABM 实践里被反复验证的东西收成了一套可操作的体系，从 ICP 定义到 TAL 分层、从 smarketing 协同到按账号度量，全书是一条完整的经营线。 依据：原书 + 公开摘要 + 行业实践整理。',
    meta: {
      publisher: 'Kogan Page',
      role: '市场负责人 / 营销总监 / B2B 增长负责人',
      date: '2025年'
    },
    stats: [
      { num: '5', label: '个构件' },
      { num: '312', label: '页' },
      { num: '4.5', label: '★评分' }
    ],
    proposition: '高价值客户的赢，不靠线索广度，靠账号深度。先把该打的账号选对，再让营销和销售围着同一本作战手册把它经营透。'
  },
  {
    id: 'account-based-growth',
    title: 'Account-Based Growth',
    subtitle: 'From ABM to ABG',
    author: 'Bev Burgess & Tim Shercliff',
    cover: '#4A90A4',
    category: '营销增长 · ABG',
    track: 'marketing',
    relatedTracks: ['marketing', 'sales-craft', 'account', 'leadership'],
    tags: ['ABG', 'ABM 进阶', '客户成功', 'LTV', '三方协同', '增长战略'],
    rating: 4.6,
    intro: '4.6★。Bev Burgess 与 Tim Shercliff 合著，把 ABM 从「营销方法」推到了「增长战略」的高度：ABM 不是线索营销的补充，而是独立的增长引擎。全书的核心主张——当你的收入依赖有限的高价值客户时，增长的杠杆不在获客广度，在账号深度。 依据：原书 + 公开摘要 + 行业实践整理。',
    meta: {
      publisher: 'Kogan Page',
      role: '市场负责人 / 销售负责人 / 客户成功负责人 / 业务负责人',
      date: '2022年'
    },
    stats: [
      { num: '5', label: '个构件' },
      { num: '304', label: '页' },
      { num: '4.6', label: '★评分' }
    ],
    proposition: '高价值客户的增长，不靠线索广度，靠账号深度。把客户成功拉进协同闭环，让签单后的扩量与续约不再靠运气。'
  },
  {
    id: 'mastering-abm',
    title: 'Mastering ABM',
    subtitle: 'Focusing on Key Clients to Scale Business',
    author: 'Kanta Kurihara',
    cover: '#8B5A8E',
    category: '营销增长 · ABM 成熟度',
    track: 'marketing',
    relatedTracks: ['marketing', 'sales-craft', 'account', 'leadership'],
    tags: ['ABM 成熟度', '组织能力', 'Mastery', '账号 owner', '知识管理', '防退回'],
    rating: 4.4,
    intro: '4.4★。Kanta Kurihara 这本 2026 年新书不满足于讲清 ABM 的机制，而是直指一个更难的问题：当组织已经跑通了基础 ABM，下一步怎么从「做了 ABM」升级到「mastering ABM」？全书的主线是把 ABM 从一套流程变成一种组织能力，用 Level 1-5 成熟度模型帮组织判断自己在哪一层、下一步该补哪块短板。 依据：原书 + 公开摘要 + 行业实践整理。',
    meta: {
      publisher: 'Japan Business Publishers',
      role: '市场负责人 / ABM 负责人 / 销售管理者 / 组织发展负责人',
      date: '2026年'
    },
    stats: [
      { num: '5', label: '个层级' },
      { num: '4', label: '个维度' },
      { num: '4.4', label: '★评分' }
    ],
    proposition: 'ABM 的终点不是跑通流程，是变成组织能力。流程可以抄，组织能力抄不来。'
  },
  {
    id: 'system-integration',
    title: '系统集成之道',
    author: '[意] 安德烈亚·普伦奇佩 / [英] 安德鲁·戴维斯 / [英] 迈克尔·霍布迪 编（孙喜 等译）',
    subtitle: '系统集成作为技术战略与商业模式',
    category: '创新战略 · 产业组织',
    track: 'strategy',
    relatedTracks: ['strategy', 'industry', 'account'],
    tags: ['系统集成', '复杂产品系统', 'CoPS', '模块化', '技术标准', '组织边界', '协调机制', '产业组织'],
    rating: 4.6,
    cover: '#0F766E',
    intro: '原书 The Business of Systems Integration 成书于 2003 年，是第一部从商业与创新角度系统阐述「系统集成」的著作，作者群来自萨塞克斯大学科技政策研究所（SPRU）复杂产品系统创新中心。全书回答一个被长期当成技术问题、实则是产业组织问题的问题：为什么越来越多的企业把不同知识、技术乃至人力资源通过价值链上的跨业务整合结合起来，去生产电力、通信、国防、大型装备这类复杂产品？从爱迪生时代的电力系统一体化，到汽车工业的产品架构模块化与组织外包协同演进，再到技术标准如何协调跨企业分工——系统集成被还原为一种技术战略和商业模式。对数智化解决方案业务，这本书提供的是「我们到底在卖什么」的底层答案：客户买的从来不是模块参数，是把一堆模块拼成可靠系统的集成能力。',
    meta: {
      publisher: '东方出版中心（2022，原版 2003）',
      role: '业务一号位 / 解决方案负责人 / 战略 / 大客户经营',
      date: '2026年10月'
    },
    stats: [
      { num: '3', label: '大部分（历史·理论·行业）' },
      { num: '12', label: '章实证与理论' },
      { num: '1', label: '条主线（协调机制）' }
    ],
    proposition: '复杂产品时代，企业竞争的单元不是产品，是把知识、技术与人力整合成可靠系统的能力——系统集成是一种产业组织模式，不是一项技术活。'
  },
  {
    id: 'five-star-sales-management',
    title: '销售团队就该这样管',
    author: '陈军',
    subtitle: '五星评定销售管理实战指南',
    category: '销售管理 · 组织体系',
    track: 'leadership',
    relatedTracks: ['leadership', 'sales-craft', 'strategy'],
    tags: ['五星评定', '销售管理', '指标设计', '作战地图', '通关培训', '销售秘籍', '薪酬机制', '人才通道'],
    rating: 4.5,
    cover: '#B45309',
    intro: '作者在顺丰统管过十八万营销队伍，这本书是他把「怎么管一支规模化的销售队伍」拆成可执行模块的结果。全书的骨架是一套叫「五星评定」的管理操作系统：先用业绩指标设计把目标翻译成星级（星级越高指标越高、人数越少），再用 4×5 作战地图把「卖给谁、卖什么、怎么卖、过程怎么算分」落成表格，接着用通关培训保证人会做、用销售秘籍保证经验可复制，最后用薪酬机制与人才通道把人的长期动力接上。六件事缺一件，前面五年建的东西就会在第 1 次人员流动里归零。读它的价值不在于学一个新名词，而在于拿到一张「销售管理到底要建哪几件事、先建哪件」的施工顺序图。',
    meta: {
      publisher: '中信出版集团（2021）',
      role: '销售管理者 / 区域负责人 / 销售运营 / 团队一号位',
      date: '2026年11月'
    },
    stats: [
      { num: '6', label: '大模块（设计+落地）' },
      { num: '5', label: '级星级评定' },
      { num: '4', label: '张落地配套表' }
    ],
    proposition: '销售管理不是「盯人」，是把目标、动作、能力、动力四件事做成一套可复制的评定系统——星级是这套系统的通用刻度。'
  },
  {
    id: 'huawei-scale-marketing',
    title: '华为规模营销法',
    author: '陈伟君',
    subtitle: '把个人能力变成组织能力的营销体系',
    category: '营销组织 · 流程体系',
    track: 'marketing',
    relatedTracks: ['marketing', 'leadership', 'strategy'],
    tags: ['规模营销', '铁三角', '狼狈组合', '哑铃型组织', '客户群细分', '客户群系统部', '产品行销部', '流程固化', '关键接触点'],
    rating: 4.6,
    cover: '#1E40AF',
    intro: '作者 1996 年进华为，从接入网产品行销经理一路做到办事处副主任、变革项目管理办公室主任助理、商务授权部副部长，写的都是自己经手过的事。这本书回答的问题是：一支营销队伍怎么从「靠几个能人打天下」变成「靠一套阵型打天下」。它的答案不是喊口号加人，而是三层叠加——先按客户群把营销体系切开，让每一层都对着一类客户；再用哑铃型结构把人和资源压到前端与研发两端，中间管理做薄；最后用「单兵→狼狈→铁三角」的阵型演进，把客户经理、解决方案专家、交付专家绑成一个共同承担结果的最小作战单元。再往下一层是运作机制（营销高层决策组织、客户群系统部、产品行销部）与流程固化（把八成例行活动固化成流程，只留两成给例外）。规模营销的本质是把不可复制的个人能力，换成可复制的组织能力。',
    meta: {
      publisher: '中国人民大学出版社（2023）',
      role: '营销负责人 / 销售管理者 / 组织与流程设计 / 大客户经营',
      date: '2026年11月'
    },
    stats: [
      { num: '5', label: '章（文化·组织·机制·流程·战术）' },
      { num: '3', label: '大营销体系（按客户群）' },
      { num: '12', label: '个关键接触点' }
    ],
    proposition: '规模营销不是人多，是组织阵型、流程固化、客户界面密度三件事的叠加——把能人的能力变成组织的动作。'
  },
  {
    id: 'huawei-sales-method',
    title: '华为销售法',
    author: '李江',
    subtitle: 'ToB 大项目从线索到回款的端到端打法',
    category: 'ToB 销售 · 项目运作',
    track: 'sales-craft',
    relatedTracks: ['sales-craft', 'account', 'marketing'],
    tags: ['ToB 销售', '市场洞察', '五看八法三定', '客户关系阶梯', 'Coach 线人', 'LTC', '销售漏斗', '准直销'],
    rating: 4.5,
    cover: '#0E6BA8',
    intro: '作者是华为数通产品线国际部渠道总监、亚太区销售总监出身，后来创办「华友汇」专门做 ToB 销售的实战辅导。这本书把华为打大客户的一套动作拆成六段：先做战略规划（既学对手又打对手），再做市场洞察（五看八法三定），然后用品牌与市场活动提前到场（MTL），接着在客户内部做关系纵深（关系阶梯、行业地图指名大客户、发展支持者与 Coach 线人），再把项目放进端到端流程里推（六阶段七种武器、尽早参与、LTC、销售漏斗），最后用团队管理保证动作不变形（狼性六要素、销售管理部、时时监测）。全书最硬的一句判断是：大项目不是输在最后一轮报价，是输在第一次见客户之前——早期介入与关系纵深决定了后期是谈价值还是谈价格。',
    meta: {
      publisher: '中信出版社（2021）',
      role: '大客户销售 / 销售管理者 / 渠道与生态 / 销售运营',
      date: '2026年11月'
    },
    stats: [
      { num: '6', label: '章（战略·洞察·品牌·关系·流程·团队）' },
      { num: '6', label: '阶段端到端流程' },
      { num: '7', label: '种营销武器' }
    ],
    proposition: 'ToB 大项目赢在端到端流程、关系纵深与早期介入三条轴的叠加；输，通常输在第一次见客户之前就注定了。'
  },
  {
    id: 'surfaces-and-essences',
    title: '表象与本质',
    author: '[美] 侯世达 / [法] 埃马纽埃尔·桑德尔（刘健、胡海、陈祺 译）',
    subtitle: '类比，思考之源和思维之火',
    category: '认知科学 · 思维方法',
    track: 'mindset',
    relatedTracks: ['mindset', 'strategy', 'leadership'],
    tags: ['类比', '范畴化', '范例', '范畴滑动', '概念形成', '隐喻', '跨域迁移', '认知科学'],
    rating: 4.7,
    cover: '#6D28D9',
    intro: '侯世达写过《集异璧》，那本书讲意义如何从无意义的符号里长出来；这一本换了个入口，讲概念如何从一长串类比里长出来。他与法国心理学家桑德尔合作十年，结论只有一句：范畴化和作类比是一回事儿。人不是先有清晰的类别再把事物放进去，而是拿新情况去比对脑子里的旧例子，像到一定程度就认定它们是一类——类别没有事先画好的边界，边界是每次比对时临时形成的。全书用词语的多义、习语的迁移、日常隐喻、朴素类比与科学史上的伟大类比，把这条结论铺成六百多页。对做方案、带团队的人来说，它拆开了「经验」这两个字：判断力不来自规则，来自范例库的密度与类比的准度。',
    meta: {
      publisher: '浙江人民出版社（2018.12，湛庐文化）',
      role: '方案与售前 / 销售管理者 / 市场与叙事 / 带教与复盘',
      date: '2026年11月'
    },
    stats: [
      { num: '8', label: '章（词语到惊天动地的类比）' },
      { num: '3', label: '层类比强度（表面·结构·因果）' },
      { num: '1', label: '句结论（范畴化即类比）' }
    ],
    proposition: '你以为自己在分类，其实你在做类比。定义不产生判断力，范例才产生——所以能力建设要从讲概念转向攒例子。'
  },
  {
    id: 'slight-edge',
    title: '微小的优势',
    author: '[美] 杰夫·奥尔森（Jeff Olson）/ 约翰·戴维·曼（John David Mann）合著',
    subtitle: '把简单的自律转化为巨大的成功与幸福（The Slight Edge）',
    category: '认知科学 · 行为与习惯',
    track: 'mindset',
    relatedTracks: ['mindset', 'leadership', 'sales-craft'],
    tags: ['复利', '微小优势', '习惯', '平台期', '延迟回报', '长期主义', '负向复利', '过程管理'],
    rating: 4.4,
    cover: '#0F766E',
    intro: '这本书不提供任何新方法，它只回答一个问题：为什么方法明明对，却做不下去。作者给的答案可以压成两句。第一句是一张图：成功与失败是两条从同一点出发的曲线，前段几乎水平重合，你分不出哪条向上哪条向下，走过某一段之后才突然分岔、迅速拉开。第二句是一个属性：真正改变结果的动作都「容易做，也容易不做」——喝水和喝可乐都容易，当天写完记录和明天再说都容易，所以它们在发生的那一刻毫无差别，也没有任何反馈告诉你选错了。围绕这两句，他把复利的三要素（正确动作、足够频率、足够时间）、量子跃迁的神话、负向复利（坏习惯不需要意志力也会滚）、以及「哲学→态度→行动→结果」这条单向链条讲了一遍。便士算术是全书唯一硬的数字：一分钱每天翻倍，第 20 天只有 5242 美元，第 30 天变成 536 万——复利的绝大部分价值集中在最后极短的一段，所以「还没见效」在逻辑上不能作为「方向错了」的证据。',
    meta: {
      publisher: 'Greenleaf Book Group Press（2013.11 第 8 周年纪念版，280 页，ISBN 978-1-62634-046-6；初版 2005 年 Success Books，168 页）',
      role: '销售与管理者 / 一线销售 / 团队带教 / 市场与内容',
      date: '2026年11月'
    },
    stats: [
      { num: '2', label: '条曲线（成功 · 失败）' },
      { num: '30', label: '天便士算术（分 → 536 万）' },
      { num: '3', label: '要素（动作 · 频率 · 时间）' }
    ],
    proposition: '决定结果的动作都容易做也容易不做——所以别指望自觉，要配结构；别在曲线最平的一段做评估，那一段本来就看不出差别。'
  },
  {
    id: 'power-of-language',
    title: '语言的力量',
    author: '[美] 维奥丽卡·玛丽安（Viorica Marian）（徐恒迦 译）',
    subtitle: '语言如何改变我们的思维、决定与行动（The Power of Language）',
    category: '认知科学 · 语言与思维',
    track: 'mindset',
    relatedTracks: ['mindset', 'marketing', 'leadership'],
    tags: ['语言', '外语效应', '框架效应', '命名', '翻译损耗', '双语', '叙事', '沟通'],
    rating: 4.5,
    cover: '#9A3412',
    intro: '作者是西北大学心理语言学家，自己会十三种语言，研究双语二十多年。这本书讲的不是说话技巧，而是更上游的一件事：人接受信息时接的不是内容，是框架，而框架由词决定。她拿实验说话——俄语把蓝色分成两个基本词，俄语母语者辨别蓝色色阶更快；用外语提同一个道德困境，更多人选择功利方案，因为情绪卷入降低（外语效应）；双语者报告在不同语言下有不同的人格特质。这些证据指向一个结论：语言不是思维的包装纸，是思维的操作界面，调用哪个词就调用了那个词背后整套分类、联想与评价标准。对做业务的人，这个结论有三层用处：客户用什么词描述问题，就框定了什么解法与什么价格空间；命名是最便宜也最难改的定位；团队对同一件事有几种说法，就有几个方向。书中关于双语延缓认知衰退、语言与储蓄率的部分在学界有方法论争议，读时需自行复核。',
    meta: {
      publisher: '简体版《语言塑造人类思维》，文汇出版社（2023.10，285 页，ISBN 978-7-5496-4097-3，读客文化）；原书 The Power of Language，Dutton 2023',
      role: '方案与售前 / 销售管理者 / 市场与品牌 / 跨区团队带教',
      date: '2026年11月'
    },
    stats: [
      { num: '11', label: '章（自我 6 · 社会 5）' },
      { num: '13', label: '种语言（作者掌握）' },
      { num: '3', label: '种框架（能力 · 问题 · 风险）' }
    ],
    proposition: '你用什么词描述问题，就框定了什么解法——语言的边界不是词库的边界，是对方能想到的选择的边界。改不动结论的时候，先改称呼它的那个词。'
  },
  {
    id: 'pyramid-principle',
    title: '金字塔原理',
    author: '[美] 芭芭拉·明托（Barbara Minto）（汪洱、高愉 译）',
    subtitle: '思考、表达和解决问题的逻辑（The Minto Pyramid Principle）',
    category: '表达与逻辑 · 结构化思维',
    track: 'mindset',
    relatedTracks: ['mindset', 'sales-craft', 'leadership'],
    tags: ['结构化思维', '结论先行', 'MECE', 'SCQA', '纵向问答', '界定问题', '标书', '汇报'],
    rating: 4.6,
    cover: '#1E3A8A',
    intro: '明托在麦肯锡做了几十年，教的是顾问怎么把复杂分析塞进客户脑子。这本书讲的不是写作技巧，是读者那一侧的机制：人接受信息不是线性接收，是先找结构，塞不进结构的就丢掉了。所以你不给他结构，他会自己造一个——而他造的那个几乎一定不是你想说的。解法是金字塔：一个总判断统几个支撑判断，纵向每一层都在回答上一层引出的那个具体问题，横向同层必须同类同序、不重不漏；开场只用四段（情境、冲突、疑问、回答），且每一句都必须是对方已经认可的事。对政企场景有两个直接用处：标书评审是逐条打分的，评委没耐心替你归纳；向上汇报的注意力窗口大约两分钟，前两分钟没拿到结论，后面都是补充材料。局限也要说清：它是英文写作语境的产物，中文公文里结论先行应落在标题层与第一段第一句；而且它只管论证清晰，不管结论正确——一个结构完美的错误结论比一个混乱的正确结论更危险。',
    meta: {
      publisher: '南海出版公司（2019.4，333 页，ISBN 978-7-5442-9482-9，新经典文化）；原作名 The Minto Pyramid Principle，中文版另有 2002 年对外翻译版与 2010 年南海版',
      role: '方案与售前 / 销售管理者 / 标书编标 / 向上汇报',
      date: '2026年12月'
    },
    stats: [
      { num: '4', label: '条规则（结论先行 · 以上统下 · 归类分组 · 逻辑递进）' },
      { num: '4', label: '段序言（情境 · 冲突 · 疑问 · 回答）' },
      { num: '2', label: '条轴（纵向问答 · 横向同层）' }
    ],
    proposition: '结论先行不是格式偏好，是让读者能一层层问下去——你替他准备好每一层的问题和答案，他才走得完你这条路。'
  },
  {
    id: 'thinking-in-systems',
    title: '系统之美',
    author: '[美] 德内拉·梅多斯（Donella H. Meadows）（邱昭良 译）',
    subtitle: '决策者的系统思考（Thinking in Systems: A Primer）',
    category: '系统科学 · 系统思考',
    track: 'mindset',
    relatedTracks: ['mindset', 'strategy', 'leadership'],
    tags: ['系统思考', '反馈回路', '存量流量', '时间延迟', '系统陷阱', '杠杆点', '边界', '漏斗治理'],
    rating: 4.7,
    cover: '#065F46',
    intro: '梅多斯是 MIT 系统动力学小组核心成员、《增长的极限》第一作者，这本书是她去世前的入门教材。全书只有一个中心判断：行为来自结构，不是来自人。清完又堆的商机、开完会又复原的推诿、加完考核又变形的数据，都是同一个道理——你改的是参数，反弹来自回路。三个工具都不复杂：把系统拆成要素、连接、目标（改要素没用，改连接才有用）；画出回路与延迟，看清什么在推回来、推回来有多迟；沿十二个杠杆点往上找，承认改数字是最弱的动作，改信息流、改规则、改目标才是真动作。书里八个系统陷阱对管理最相关的是四个：目标侵蚀、转嫁负担、政策阻力、公地悲剧。局限：案例以生态、资源、城市为主，企业管理案例很少，所有映射要自己做；对延迟只讲重要性不给量化方法，很容易被用成「这是系统问题」的高级空话。',
    meta: {
      publisher: '浙江人民出版社（2012.8，290 页，ISBN 978-7-213-0501-1，湛庐文化）；2023 年浙江教育出版社出新版，译者同为邱昭良',
      role: '区域管理者 / 运营 BP / 跨部门协同 / 漏斗治理',
      date: '2026年12月'
    },
    stats: [
      { num: '12', label: '个杠杆点（参数 → 信息流 → 规则 → 目标 → 范式）' },
      { num: '8', label: '个系统陷阱（最相关：目标侵蚀 · 转嫁负担 · 政策阻力 · 公地悲剧）' },
      { num: '3', label: '个构件（要素 · 连接 · 目标）' }
    ],
    proposition: '你改的是参数，反弹来自结构——想让一件事不回来，先找到那个把它推回来的回路，再找到延迟在哪里。'
  },
  {
    id: 'factfulness',
    title: '事实',
    author: '[瑞典] 汉斯·罗斯林、欧拉·罗斯林、安娜·罗斯林·罗朗德（张征 译）',
    subtitle: '用数据思考，避免情绪化决策（Factfulness）',
    category: '思维方法 · 数据与判断',
    track: 'mindset',
    relatedTracks: ['mindset', 'marketing', 'leadership'],
    tags: ['数据素养', '认知偏差', '分布思维', '负面本能', '直线本能', '风险双算', '四档收入'],
    rating: 4.6,
    cover: '#B45309',
    intro: '罗斯林在全球用十三道基础事实题考过医生、记者、企业高管乃至国家元首，平均正确率不到三成，而随机选三项的大猩猩能得三分之一——人输给随机，而且错得有规律：几乎所有人都比实际更悲观。他把这归成十种本能：鸿沟、负面、直线、恐惧、规模、以偏概全、宿命、单一视角、归咎、急迫。每一种都有触发条件和对应的破解动作，共同点是都不要求你「更客观」，只要求换一个动作。对 B2B 业务的用处有三处：区域判断系统性偏悲观（坏消息传播效率是十倍）、用二元对立替代四档分布（同一省里省会与县域差两级）、把危险当风险（只算丢了会怎样，不算概率）。三点局限必须说清：数据止于 2016—2017，疫情后不少指标回退，方法可用数字须重查；它常被当乐观主义读，而作者自称「可能主义者」；它只教看清现状，不教怎么做决策。',
    meta: {
      publisher: '文汇出版社（2019.4，408 页，ISBN 978-7-5496-2812-4，读客文化）；原作名 Factfulness: Ten Reasons We\'re Wrong About The World',
      role: '区域管理者 / 运营 BP / 市场判断 / 复盘主持',
      date: '2026年12月'
    },
    stats: [
      { num: '10', label: '种本能（各有破解动作）' },
      { num: '4', label: '档收入（取代富国/穷国二分）' },
      { num: '13', label: '道事实题（人类平均不到三成）' }
    ],
    proposition: '你的直觉装着一张旧地图，而且它偏坏——破解的办法不是更努力地想，是每次判断都多问一句「中间那 60% 是什么样、分母是多少」。'
  },
  {
    id: 'model-thinker',
    title: '模型思维',
    author: '[美] 斯科特·佩奇（Scott E. Page）（贾拥民 译）',
    subtitle: '用多个模型理解世界、做出决策（The Model Thinker）',
    category: '思维方法 · 多模型决策',
    track: 'mindset',
    relatedTracks: ['mindset', 'strategy', 'sales-craft'],
    tags: ['多模型思维', '幂律分布', '网络与结构洞', '马尔可夫', '博弈与信号', '阈值临界点', '路径依赖'],
    rating: 4.5,
    cover: '#334155',
    intro: '佩奇在圣塔菲研究所做复杂性科学，这本书是他的模型课讲义。核心主张反直觉：不要找一个对的模型，要同时用三四个——所有模型都是错的，但有些有用。多模型的价值不在全面，在校验：几个模型一致的地方是硬的，冲突的地方是你还没看懂。他把模型用途拆成七个（推理、解释、设计、沟通、行动、预测、探索），最容易混的是「解释」与「预测」：能解释现象不代表能预测，用解释模型做预测是管理误判的主要来源。对政企最相关的六个族群：分布（正态 vs 幂律——客户价值、项目金额、销售业绩几乎都是幂律，而管理直觉是正态，于是资源平摊、头部流失、把极端值当异常）、网络（枢纽与结构洞，项目推不动的真相常是结构洞没人占）、马尔可夫（把「这个阶段很难推」换成转移率）、博弈（囚徒困境、协调、信号——无成本的承诺不是信号）、阈值（点火前投什么都像浪费）、路径依赖（客户为什么不改）。局限也很硬：数学密度高，二十九个模型能直接用于管理的不到三分之一；对数据质量几乎不讨论；最大的风险是给出「已经理解了」的错觉——模型是地图，不是地形。',
    meta: {
      publisher: '浙江人民出版社（2019.11，561 页，ISBN 978-7-2130-9543-6，湛庐文化·圣塔菲书系）；原作名 The Model Thinker: What You Need to Know to Make Data Work for You',
      role: '区域管理者 / 运营 BP / 渠道与市场策略 / 数据化经营',
      date: '2026年12月'
    },
    stats: [
      { num: '7', label: '个模型用途（最易混：解释 vs 预测）' },
      { num: '6', label: '个最相关族群（分布·网络·马尔可夫·博弈·阈值·路径依赖）' },
      { num: '29', label: '章模型（能直接用于管理不到三分之一）' }
    ],
    proposition: '不要找一个对的模型，要同时用三四个模型对着同一个现象各说一遍——它们一致的地方是硬的，冲突的地方是你还没看懂的地方。'
  },
  {
    id: 'superforecasting',
    title: '超预测',
    author: '[美] 菲利普·E. 泰洛克、丹·加德纳（熊祥 译）',
    subtitle: '预见未来的艺术和科学（Superforecasting）',
    category: '决策科学 · 预测与校准',
    track: 'mindset',
    relatedTracks: ['mindset', 'sales-craft', 'leadership'],
    tags: ['预测', '赢率校准', '布里尔分数', '狐狸与刺猬', '贝叶斯更新', '基准率', '四格复盘'],
    rating: 4.6,
    cover: '#1D4ED8',
    intro: '泰特洛克用美国政府的预测竞赛（IARPA 的 ACE 项目）找了数千人，对几百个有明确截止和明确结果的问题做概率预测，然后用布里尔分数公开排名——把「你给的信心」和「实际结果」放在一起算。结果推翻两条常识：专家的长期表现不如随机（因为他们只有一个大想法，是伯林说的「刺猬」）；而预测能力可以训练，最顶尖那一小批人方法并不神秘——把问题分三类只做第三类、把大问题拆小、用数字说概率、小步更新并记触发、主动找反证、区分运气与能力、和团队一起校准。对 B2B 业务对症三个顽疾：赢率是感觉不是数字（全公司的「七成」实际可能只有三成五）、预测只做一次不许改（于是停止学习）、复盘只认结果（系统性奖励运气、惩罚不幸运的正确判断）。三点局限：ACE 题目都有明确截止与胜负判定，政企判断多数没有，得先改造；布里尔分数要几十次样本才有意义；极容易被用成「概率话术」——不计分的概率表达比模糊表达更糟。',
    meta: {
      publisher: '中信出版社（2016.7，424 页，ISBN 978-7-5086-6266-4；同年 3 月另有 349 页版）；原作名 Superforecasting: The Art and Science of Prediction',
      role: '区域管理者 / 运营 BP / 销售预测 / 复盘主持',
      date: '2026年12月'
    },
    stats: [
      { num: '3', label: '类问题（只预测「介于之间」那一类）' },
      { num: '7', label: '个习惯（分类·拆解·概率·更新·反证·分离·校准）' },
      { num: '4', label: '格复盘（对赢·对输·错赢·错输）' }
    ],
    proposition: '预测不是天赋也不是态度，是一项可以计分的技能——把问题分成三类、用小步更新替代推翻重来、并且敢给自己的判断打分。'
  },
  {
    id: 'structure-thinking',
    title: '结构思考力',
    author: '李忠秋',
    subtitle: '让思考更清晰、表达更有力的方法（金字塔原理的中文施工手册）',
    category: '表达与逻辑 · 结构化表达',
    track: 'mindset',
    relatedTracks: ['mindset', 'sales-craft'],
    tags: ['结构化表达', '三层次模型', '论证类比', '5W2H', '结构罗盘', '一页纸', 'PPT 结构化'],
    rating: 4.3,
    cover: '#0E7490',
    intro: '这本书解决的是一个很具体的问题：明托的《金字塔原理》读完了，为什么还是写不出中文汇报。李忠秋把结构化拆成三层——理解（5W2H 把隐性信息问全）、重构（用四原则搭结构）、呈现（关系决定图示），再把明托的四原则压成四个字「论、证、类、比」，配上 PPT 与图示的具体做法。它的最大增量在三处：结论先行落到「标题层与第一段第一句」以适配中文公文体例；「基于目标定主题」把「关于……的汇报」改成带主张的结论句；以及图示选型规则（先判并列/递进/包含/因果/对比，再选图型）。必须说清局限：核心框架来自明托，这本书的贡献在本土化与工具化；案例多为企业内训场景，政企的多方评审与标书体例未覆盖；它同样不管结论对不对，而结构越漂亮，错误结论看起来越可信。',
    meta: {
      publisher: '电子工业出版社（2022.5 全新升级版，248 页，ISBN 978-7-1214-3044-2，世纪波）；2014.9 初版 208 页，ISBN 978-7-1212-3990-8',
      role: '方案与售前 / 汇报材料撰写 / 新人带教 / 评审主持',
      date: '2026年12月'
    },
    stats: [
      { num: '3', label: '层次（理解 · 重构 · 呈现）' },
      { num: '4', label: '字诀（论 · 证 · 类 · 比）' },
      { num: '5', label: '步法（理念 · 主题 · 纵向 · 横向 · 演示）' }
    ],
    proposition: '结构不是把话说漂亮，是先把事想清楚——想清楚了结构自己会说话，没想清楚任何模板都救不了。'
  }
]