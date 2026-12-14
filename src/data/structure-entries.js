// 结构化思维 · 四道入口（structure-track 落地页 /structure 的数据源）
//
// 与 reading-paths.js 里的 structure-track 一一对应：4 道入口 / 13 本书，书的顺序完全一致。
// 这里只负责「门面」：每道入口一个症状（用户的原话）、一个本质（为什么不是你以为的那个原因）、
// 一个解法（动手怎么做），和每本书的一句话定位（让人分得清《金字塔原理》和《结构思考力》差在哪）。
//
// ⚠️ 改动顺序必须同步三处：reading-paths.js 的 structure-track、themes.js 的 structure.bookIds、本文件。

export const structureEntries = [
  {
    id: 'no-focus',
    no: '入口一',
    title: '写东西没重点',
    symptom: '八页报告交上去，领导翻到第三页就问：所以呢？',
    essence:
      '不是文笔问题，是顺序问题——你按自己想明白的顺序写，他要的是按他判断的顺序读。',
    fix:
      '结论先行，落在标题层和第一段第一句；纵向每一层只回答上一层引出的那个问题，横向同层必须同类、同序、不重不漏。',
    books: [
      { bookId: 'pyramid-principle', role: '原理：读者脑子怎么接信息' },
      { bookId: 'structure-thinking', role: '施工：中文公文体例怎么落' },
      { bookId: 'concise-expression', role: '压缩：一页纸再压成三句' }
    ]
  },
  {
    id: 'led-away',
    no: '入口二',
    title: '容易被观点带走',
    symptom: '他讲得头头是道，我点头点了一路；回来一想，他到底凭什么这么说？',
    essence:
      '你审的是「讲得好不好」，没审「理由撑不撑得住结论」；也没审自己是不是先信了，再去找证据。',
    fix:
      '先把论题、结论、理由分开，再查假设与证据；然后反过来查自己的直觉——十种本能各有名字，且都比实际更悲观。',
    books: [
      { bookId: 'rc32', role: '拆别人的：论题·结论·理由·假设' },
      { bookId: 'factfulness', role: '查自己的：十种本能与直觉偏差' },
      { bookId: 'surfaces-and-essences', role: '看隐蔽的：范畴化即类比' }
    ]
  },
  {
    id: 'recurring',
    no: '入口三',
    title: '问题反复出现',
    symptom: '同样的问题，去年改过、上季度改过，这个月又冒出来了。',
    essence:
      '你一直在调参数——换人、加指标、压费用；反弹来自结构：回路、延迟、存量与流量。',
    fix:
      '画出回路、标出延迟、找到杠杆点；再往上一层看长链因果，别把原因归给最近那一步。',
    books: [
      { bookId: 'thinking-in-systems', role: '画结构：回路·延迟·杠杆点' },
      { bookId: 'deep-thinking', role: '拔一层：长链因果，别只看一步' }
    ]
  },
  {
    id: 'decide-incomplete',
    no: '入口四',
    title: '信息不全还要决定',
    symptom: '数据只有一半，会已经开完了，还得拍。',
    essence:
      '不是要等更多信息，是要把「大概吧」变成能打分的数字，并且知道自己在被哪个偏差牵着走。',
    fix:
      '先认识两套系统与典型偏差；再把判断拆成可校准的概率，锚基准率、记更新、主动找反证；同时用三四个模型互校，冲突的地方就是你还没看懂的地方。',
    books: [
      { bookId: 'rc30', role: '先认偏差：谁在替你决定' },
      { bookId: 'superforecasting', role: '再上刻度：七成把握写成数字' },
      { bookId: 'model-thinker', role: '多模型互校：别只找一个对的' },
      { bookId: 'smart-thinking', role: '三层级框架：概念→创新→最优化' },
      { bookId: 'ask-right-questions', role: '收口：问对问题比找答案值钱' }
    ]
  }
]

// 四道入口合计书目数（用于落地页统计，不要写死 13）
export const structureEntryBookCount = structureEntries.reduce(
  (n, e) => n + e.books.length,
  0
)

export function getEntry(id) {
  return structureEntries.find(e => e.id === id) || null
}
