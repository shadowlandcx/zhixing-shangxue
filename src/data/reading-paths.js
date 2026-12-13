// 阅读路径 · 策展式跨书阅读序列（含「下一步读」联动）
// 与 tracks.js 的赛道内「进阶阅读路径」互补：这里是跨书、按业务目标编排的精读顺序。
export const readingPaths = [
  {
    id: 'tog-deal',
    title: '政企打单进阶 · 政企场景适用',
    icon: '🏛️',
    audience: '政企销售 / 大客户经理 / 销售管理者',
    desc: '从建立政企 ToG 全局认知，到大客户经营、复杂机会管控、解决方案对话，再到谈判收口——一条可落地的打单进阶链。扩展段覆盖政企采购流程、行业洞察、竞争定位、差异化设计、账号化经营与高风险沟通。',
    steps: [
      { bookId: 'gov-enterprise-sales', note: '建立政企 ToG 全局认知：政府采购、信创、招投标、预算制、决策链、关系经营与合规边界。' },
      { bookId: 'key-account-management', note: '把客户当组合经营：关键客户经理角色、客户分级与相合性模型。' },
      { bookId: 'strategic-selling', note: '复杂机会的标准打法：蓝表/绿表、四类买家角色、胜负信号。' },
      { bookId: 'new-solution-selling', note: '从卖产品转向卖解决方案：痛点到共识的对话框架。' },
      { bookId: 'insight-principle', note: '行业洞察：七维度框架读懂客户行业，建立「比客户还懂他」的专业信任。' },
      { bookId: 'competitive-strategy', note: '竞争定位：五力模型与三大通用战略，避开政企赛道的价格战陷阱。' },
      { bookId: 'blue-ocean-strategy', note: '差异化方案设计：ERRC 四步动作，在政企红海中开创无争价值。' },
      { bookId: 'procurement-40', note: '政企采购流程：从预算编制到招投标评分，理解客户采购全链路。' },
      { bookId: 'abm', note: '账号化经营：以政企客户为单位的围猎战役，营销与销售共用一本作战手册。' },
      { bookId: 'crucial-conversations', note: '高风险沟通：政企场景下的冲突处理、谈判僵局与向上汇报。' },
      { bookId: 'power-negotiation', note: '价格与条款谈判的战术、让步节奏与锚定。' },
      { bookId: 'principled-negotiation', note: '原则谈判：守住底线、保全长期关系。' },
      { bookId: 'escape-velocity', note: '新业务换轨：政企新业务如何设置隔离区，不被成熟业务的引力吞掉。' },
      { bookId: 'rc16', note: '大客户管理流程：客户价值细分、决策链覆盖与联合业务规划。' },
      { bookId: 'rc18', note: '信任五环：建立信任的五个关键动作。' },
      { bookId: 'rc19', note: '值得信赖的顾问：从卖产品到经营客户。' },
      { bookId: 'rc04', note: '桑德拉：反向提问与平等对话。' },
      { bookId: 'rc09', note: '挑战式销售：商业洞察三要素，重构客户认知。' }
    ]
  },
  {
    id: 'sales-rookie',
    title: '销售新人 → 销售冠军',
    icon: '🚀',
    audience: '新销售 / 销售骨干',
    desc: '从建立销售世界观，到掌握挑战式、SPIN、信任五环与顾问式经营——一线打法的进阶顺序。',
    steps: [
      { bookId: 'rc01', note: '建立「教导—定制—掌控」的挑战式销售世界观。' },
      { bookId: 'rc02', note: '用硅谷蓝图看清销售流程与协同分工。' },
      { bookId: 'rc20', note: 'SPIN：用提问重构客户痛点。' },
      { bookId: 'rc04', note: '桑德拉：反向提问与平等对话。' },
      { bookId: 'rc18', note: '信任五环：建立信任的五个关键动作。' },
      { bookId: 'rc19', note: '值得信赖的顾问：从卖产品到经营客户。' },
      { bookId: 'sales-brainwashing', note: '销售基本功：客户嘴上说的 vs 心里想的，问答赞处理异议，七步成交法。' },
      { bookId: 'customer-acquisition-sales', note: '拓客系统：SDR 与 AE 分工、线索五阶段流水线、播种撒网狙击。' },
      { bookId: 'ai-agents-sales-revenue', note: 'AI 销售智能体实战：16 类销售场景 × 智能体方案，话术演练与跟进节奏的 AI 落地。' },
      { bookId: 'ai-agents-sales-revenue-en', note: 'AI Agents for Sales & Revenue Operations：英文版，面向营收运营的 AI 智能体全景。' }
    ]
  },
  {
    id: 'marketing-lead',
    title: '营销负责人成长路径',
    icon: '📣',
    audience: '市场 / 品牌 / 产品营销负责人',
    desc: '从产品营销基本功，到定位、跨越鸿沟与 ABM 账号化增长——ToB 营销负责人的能力构建顺序。',
    steps: [
      { bookId: 'tech-product-marketing', note: '产品营销的职能边界与战略工具。' },
      { bookId: 'positioning', note: '定位：在用户心智中占一个位置。' },
      { bookId: 'crossing-the-chasm', note: '跨越鸿沟：从早期市场到主流市场。' },
      { bookId: 'abm', note: 'ABM：按账号精准经营。' },
      { bookId: 'visual-hammer', note: '视觉锤：用视觉符号钉住品牌。' }
    ]
  },
  {
    id: 'mgr-track',
    title: '管理者进阶路径',
    icon: '👥',
    audience: '新经理 / 团队负责人 / 管理者',
    desc: '从教练式领导，到领导梯队、高产出管理与经营系统——带人带团队的递进阅读。',
    steps: [
      { bookId: 'coaching-for-performance', note: '高绩效教练：用提问代替给答案。' },
      { bookId: 'leadership-pipeline', note: '领导梯队：各层级的角色转型。' },
      { bookId: 'high-output-management', note: '高产出管理：用指标与会议驱动产出。' },
      { bookId: 'danaher-model', note: '丹纳赫经营系统：可复制的增长引擎。' },
      { bookId: 'principles', note: '原则：把决策变成可复用的原则。' },
      { bookId: 'sales-operations-management', note: '销售运营管理：4+1 管理模式（GIFTS）与年度运营计划体系——把战略落成目标、策略、人员、费用、奖金五问。' }
    ]
  },
  {
    id: 'org-learning',
    title: '组织学习 · 团队心智',
    icon: '🧠',
    audience: '团队 / HR / 组织发展',
    desc: '从行动科学原典，到认知觉醒与系统思考——让团队真正「学以致用」的阅读链。',
    steps: [
      { bookId: 'tip', note: '行动科学原典：宣称理论 vs 使用理论、双环学习。' },
      { bookId: 'cognitive-awakening', note: '认知觉醒：元认知与自我驱动。' },
      { bookId: 'rc30', note: '思考快与慢：两套思维系统与前文偏误。' },
      { bookId: 'rc51', note: '第五项修炼：系统思考与学习型组织。' },
      { bookId: 'crucial-conversations', note: '关键对话：高风险对话的处理框架。' }
    ]
  },
  {
    id: 'strategy-track',
    title: '战略思维路径',
    icon: '🧭',
    audience: '管理者 / 战略岗',
    desc: '从竞争战略根基，到蓝海、颠覆式创新与战略定力——建立看方向与打法盘的思维框架。',
    steps: [
      { bookId: 'competitive-strategy', note: '竞争战略：五力模型与三种通用战略。' },
      { bookId: 'blue-ocean-strategy', note: '蓝海战略：跳出竞争、重构价值曲线。' },
      { bookId: 'innovators-dilemma', note: '创新者的窘境：颠覆式创新的规律。' },
      { bookId: 'rc50', note: '战略 7 力：护城河的来源。' },
      { bookId: 'scene-intelligence', note: '场景智能：AI 原生的硅基管理，把场景作为竞争单位重新思考战略。' }
    ]
  },
  {
    id: 'account-master',
    title: '大客户经营进阶',
    icon: '🏛️',
    audience: '大客户经理 / 客户成功 / 生态负责人',
    desc: '从把单个客户做深，到把客户当组合经营，再到用谈判守住利润——客户经营的完整进阶链。',
    steps: [
      { bookId: 'key-account-management', note: '相合性模型：判断「谁才配当关键客户」，而不是谁大谁关键。' },
      { bookId: 'rc16', note: '大客户管理流程与实务：把经营动作标准化。' },
      { bookId: 'rc09', note: '客户关系管理战略框架：从关系维护到价值共创。' },
      { bookId: 'salesforce-legend', note: '客户成功与 NRR：让续约成为增长引擎。' },
      { bookId: 'power-negotiation', note: '谈判收口：守住价格与条款，别让经营成果在最后一步漏掉。' }
    ]
  },
  {
    id: 'tech-literacy',
    title: '技术认知补课路径',
    icon: '⚡',
    audience: '销售 / 售前 / 转岗做 ToB 的同学',
    desc: '不必成为工程师，但要能听懂客户的技术语言、讲清方案背后的业务取舍。',
    steps: [
      { bookId: 'chip-history', note: '先建立技术产业的宏观感：为什么技术会这样演进。' },
      { bookId: 'cloud-primer', note: '云计算通俗讲义：把最常遇到的技术概念补齐。' },
      { bookId: 'zero-trust', note: '零信任与安全：政企客户绕不开的合规语境。' },
      { bookId: 'industry-research', note: '行业研究方法：两周摸清一个陌生行业。' },
      { bookId: 'singularity-nearer', note: 'AI 前沿：判断趋势，别被概念带节奏。' },
      { bookId: 'shuzhi-enterprise', note: '数智强企：国企数智化转型的 IOMM 评估框架与五大结构性痛点诊断。' },
      { bookId: 'deep-calculating-network', note: '深入浅出算力网络：算力作为新基础设施， IDC 四阶段与采购四阶段的结构同构。' },
      { bookId: 'calculating-rise', note: '算力崛起：算力社会影响的四维分析框架——经济效率、就业结构、公共服务、数字鸿沟。' }
    ]
  },
  {
    id: 'mindset-growth',
    title: '心智与影响力进阶',
    icon: '🧠',
    audience: '所有岗位（尤其新任管理者）',
    desc: '方法论能不能落地，取决于底层心智。这条链解决「道理都懂、就是做不到」。',
    steps: [
      { bookId: 'cognitive-awakening', note: '认知觉醒：先看见自己的思维模式与惯性。' },
      { bookId: 'rc34', note: '原子习惯：用环境设计替代意志力，把改变变成默认选项。' },
      { bookId: 'rc32', note: '学会提问：批判性思维，别把假设当事实。' },
      { bookId: 'rc35', note: '能力陷阱：警惕「越擅长越被困住」，先行动再思考。' },
      { bookId: 'rc31', note: '纳瓦尔宝典：把特定知识产品化，放大个人杠杆。' },
      { bookId: 'cognitive-drive', note: '认知驱动：从「想成功」到「做成事」，用认知升级替代动机焦虑。' },
      { bookId: 'smart-thinking', note: '如何成为更聪明的人：三层级思维框架（概念思维→创新思考→最优化决策），元认知的操作手册。' },
      { bookId: 'deep-thinking', note: '深度思维：长链因果与系统思考，对抗碎片化思维的解药。' },
      { bookId: 'success-mindsets', note: '心态：成长型思维与固定型思维的分野，决定你能走多远。' },
      { bookId: 'tomorrowmind', note: '我们终将穿越风暴：五种心理力量，在不确定性中保持韧性与创造力。' }
    ]
  },
  {
    id: 'structure-track',
    title: '结构化思维 · 四道入口',
    icon: '🧱',
    audience: '方案与售前 / 区域管理者 / 运营 BP / 需要写清楚和想清楚的人',
    desc: '结构化思维不是一个能力，是四个不同毛病的四个不同解法。这条路径按「你遇到了什么问题」分四道入口：写东西没重点、容易被观点带走、问题反复出现、信息不全还要决定。每道入口两到三本，按顺序读，不要跳。四道全走完，才算把这套东西装进手里。',
    steps: [
      { bookId: 'pyramid-principle', note: '入口一｜写东西没重点：结论先行不是格式偏好，是让读者能一层层问下去。纵向每一层回答上一层引出的那个问题，横向同层必须同类同序、不重不漏。' },
      { bookId: 'structure-thinking', note: '入口一续：结构思考力。原理的中文施工手册——标题层结论先行、主题必须带主张、先判关系再选图。' },
      { bookId: 'concise-expression', note: '入口一收口：概括力三步法，把一页纸再压成三句话。金字塔管结构，这本管压缩。' },
      { bookId: 'rc32', note: '入口二｜容易被观点带走：学会提问。先分清论题、结论、理由，再查假设与证据——把「他说得有道理」换成「他的理由撑不撑得住结论」。' },
      { bookId: 'factfulness', note: '入口二续：事实。上一本教你怎么审别人的论据，这一本教你审自己的直觉——十种本能各有名字，且都比实际更悲观。' },
      { bookId: 'surfaces-and-essences', note: '入口二收口：表象与本质。范畴化即类比——很多「看起来一样」的判断，本质并不相同，这是被带走的最隐蔽路径。' },
      { bookId: 'thinking-in-systems', note: '入口三｜问题反复出现：系统之美。你改的是参数，反弹来自结构。画出回路、标出延迟、找到杠杆点，才知道该在哪一层动手。' },
      { bookId: 'deep-thinking', note: '入口三续：深度思维。长链因果与系统思考，专门治「只看一步」的归因习惯。' },
      { bookId: 'rc30', note: '入口四｜信息不全还要决定：思考，快与慢。先认识自己的两套系统与典型偏差，再谈判断质量——不认识偏差的人，学多少决策工具都会被偏差吃掉。' },
      { bookId: 'superforecasting', note: '入口四续：超预测。把「七成把握」变成可校准的数字——先分类、再拆解、锚基准率、记更新、找反证，最后敢给自己打分。' },
      { bookId: 'model-thinker', note: '入口四续：模型思维。不要找一个对的模型，要同时用三四个——一致的地方是硬的，冲突的地方是你还没看懂。' },
      { bookId: 'smart-thinking', note: '入口四续：如何成为更聪明的人。三层级思维框架（概念思维→创新思考→最优化决策），把判断做成可复核的流程。' },
      { bookId: 'ask-right-questions', note: '入口四收口：问对问题，做对事。信息不全时，问对问题比找到答案更值钱。' }
    ]
  }
]

export function getPath(id) {
  return readingPaths.find(p => p.id === id) || null
}
// 返回某本书所属的阅读路径，以及「下一步」书本 id（用于 BookDetail 联动）
export function pathContextForBook(bookId) {
  const list = readingPaths
    .map(p => {
      const idx = p.steps.findIndex(s => s.bookId === bookId)
      if (idx < 0) return null
      const next = p.steps[idx + 1] ? p.steps[idx + 1].bookId : null
      return { path: p, index: idx, next }
    })
    .filter(Boolean)
  return list
}
