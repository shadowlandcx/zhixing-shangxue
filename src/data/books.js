// 合并导出层：视图只认本文件导出的 books / categories / getBook。
// 元数据（meta）常驻主包，供书架 / 首页 / 轨道 / 搜索使用；
// 大段正文（content / report）改为动态 import 按需分片加载（见 getBookContent / getBookReport），
// 使首屏主包体积显著下降，正文仅在打开读书笔记 / 研报时加载。

import { metaArray } from './books-meta'

// 仅元数据（不含 content / report）
export const books = metaArray

export const categories = [...new Set(books.map((b) => b.category))]

export function getBook(id) {
  return books.find((b) => b.id === id) || books[0]
}

// 读书笔记正文：每本书独立分片 notes/<id>.js，动态 import 按需加载；
// 未生成时分片时回退到旧 books-content.js（兼容过渡）
export async function getBookContent(id) {
  try {
    const mod = await import(`./notes/${id}.js`)
    if (mod.note) return mod.note
  } catch (e) {
    // 分片未生成，回退旧数据
  }
  const { contents } = await import('./books-content')
  return contents[id] || ''
}

// 营销·销售研报：每本书独立模块文件，按 id 动态 import 各自分片
const reportModules = {
  'tech-product-marketing': () => import('./reports/tech-product-marketing'),
  'smart-pricing': () => import('./reports/smart-pricing'),
  'chip-history': () => import('./reports/chip-history'),
  'zero-trust': () => import('./reports/zero-trust'),
  'singularity-nearer': () => import('./reports/singularity-nearer'),
  'danaher-model': () => import('./reports/danaher-model'),
  'industry-research': () => import('./reports/industry-research'),
  'salesforce-legend': () => import('./reports/salesforce-legend'),
  'cloud-primer': () => import('./reports/cloud-primer'),
  'cognitive-awakening': () => import('./reports/cognitive-awakening'),
  'tip': () => import('./reports/tip'),
  'tip-cn08': () => import('./reports/tip-cn08'),
  'tip-cn24': () => import('./reports/tip-cn24'),
  'key-account-management': () => import('./reports/key-account-management'),
  'rc01': () => import('./reports/rc01'),
  'rc02': () => import('./reports/rc02'),
  'rc03': () => import('./reports/rc03'),
  'rc04': () => import('./reports/rc04'),
  'rc05': () => import('./reports/rc05'),
  'rc06': () => import('./reports/rc06'),
  'rc07': () => import('./reports/rc07'),
  'rc08': () => import('./reports/rc08'),
  'rc09': () => import('./reports/rc09'),
  'rc10': () => import('./reports/rc10'),
  'rc11': () => import('./reports/rc11'),
  'rc12': () => import('./reports/rc12'),
  'rc13': () => import('./reports/rc13'),
  'rc14': () => import('./reports/rc14'),
  'rc15': () => import('./reports/rc15'),
  'rc16': () => import('./reports/rc16'),
  'rc17': () => import('./reports/rc17'),
  'rc18': () => import('./reports/rc18'),
  'rc19': () => import('./reports/rc19'),
  'rc20': () => import('./reports/rc20'),
  'rc21': () => import('./reports/rc21'),
  'rc22': () => import('./reports/rc22'),
  'rc23': () => import('./reports/rc23'),
  'rc24': () => import('./reports/rc24'),
  'rc25': () => import('./reports/rc25'),
  'rc26': () => import('./reports/rc26'),
  'rc27': () => import('./reports/rc27'),
  'rc28': () => import('./reports/rc28'),
  'rc29': () => import('./reports/rc29'),
  'rc30': () => import('./reports/rc30'),
  'rc31': () => import('./reports/rc31'),
  'rc32': () => import('./reports/rc32'),
  'rc33': () => import('./reports/rc33'),
  'rc34': () => import('./reports/rc34'),
  'rc35': () => import('./reports/rc35'),
  'rc36': () => import('./reports/rc36'),
  'rc37': () => import('./reports/rc37'),
  'rc38': () => import('./reports/rc38'),
  'rc39': () => import('./reports/rc39'),
  'rc40': () => import('./reports/rc40'),
  'rc41': () => import('./reports/rc41'),
  'rc42': () => import('./reports/rc42'),
  'rc43': () => import('./reports/rc43'),
  'rc44': () => import('./reports/rc44'),
  'rc45': () => import('./reports/rc45'),
  'rc46': () => import('./reports/rc46'),
  'rc47': () => import('./reports/rc47'),
  'rc48': () => import('./reports/rc48'),
  'rc49': () => import('./reports/rc49'),
  'rc50': () => import('./reports/rc50'),
  'rc51': () => import('./reports/rc51'),
  'rc52': () => import('./reports/rc52'),
  'rc53': () => import('./reports/rc53'),
  'rc54': () => import('./reports/rc54'),
  'rc55': () => import('./reports/rc55'),
  'rc56': () => import('./reports/rc56'),
  'rc57': () => import('./reports/rc57'),
  'strategic-selling': () => import('./reports/strategic-selling'),
  'power-negotiation': () => import('./reports/power-negotiation'),
  'principled-negotiation': () => import('./reports/principled-negotiation'),
  'gov-enterprise-sales': () => import('./reports/gov-enterprise-sales'),
  'crossing-the-chasm': () => import('./reports/crossing-the-chasm'),
  'positioning': () => import('./reports/positioning'),
  'abm': () => import('./reports/abm'),
  'coaching-for-performance': () => import('./reports/coaching-for-performance'),
  'leadership-pipeline': () => import('./reports/leadership-pipeline'),
  'crucial-conversations': () => import('./reports/crucial-conversations'),
  'competitive-strategy': () => import('./reports/competitive-strategy'),
  'ai-for-sales': () => import('./reports/ai-for-sales'),
  'new-solution-selling': () => import('./reports/new-solution-selling'),
  'visual-hammer': () => import('./reports/visual-hammer'),
  '22-immutable-laws': () => import('./reports/22-immutable-laws'),
  'blue-ocean-strategy': () => import('./reports/blue-ocean-strategy'),
  'high-output-management': () => import('./reports/high-output-management'),
  'innovators-dilemma': () => import('./reports/innovators-dilemma'),
  'principles': () => import('./reports/principles'),
  'ji-kong': () => import('./reports/ji-kong'),
  'escape-velocity': () => import('./reports/escape-velocity'),
  'system-integration': () => import('./reports/system-integration'),
  'five-star-sales-management': () => import('./reports/five-star-sales-management'),
  'huawei-scale-marketing': () => import('./reports/huawei-scale-marketing'),
  'huawei-sales-method': () => import('./reports/huawei-sales-method'),
  'surfaces-and-essences': () => import('./reports/surfaces-and-essences'),
  'slight-edge': () => import('./reports/slight-edge'),
  'power-of-language': () => import('./reports/power-of-language'),
  'pyramid-principle': () => import('./reports/pyramid-principle'),
  'thinking-in-systems': () => import('./reports/thinking-in-systems'),
  'factfulness': () => import('./reports/factfulness'),
  'model-thinker': () => import('./reports/model-thinker'),
  'superforecasting': () => import('./reports/superforecasting'),
  'structure-thinking': () => import('./reports/structure-thinking'),
  'procurement-40': () => import('./reports/procurement-40'),
  'insight-principle': () => import('./reports/insight-principle'),
  'cognitive-drive': () => import('./reports/cognitive-drive'),
  'smart-thinking': () => import('./reports/smart-thinking'),
  'tomorrowmind': () => import('./reports/tomorrowmind'),
  'success-mindsets': () => import('./reports/success-mindsets'),
  'shuzhi-enterprise': () => import('./reports/shuzhi-enterprise'),
  'ai-agents-sales-revenue': () => import('./reports/ai-agents-sales-revenue'),
  'deep-calculating-network': () => import('./reports/deep-calculating-network'),
  'ai-agents-sales-revenue-en': () => import('./reports/ai-agents-sales-revenue-en'),
  'calculating-rise': () => import('./reports/calculating-rise'),
  'sales-brainwashing': () => import('./reports/sales-brainwashing'),
  'customer-acquisition-sales': () => import('./reports/customer-acquisition-sales'),
  'deep-thinking': () => import('./reports/deep-thinking'),
  'scene-intelligence': () => import('./reports/scene-intelligence'),
  'sales-operations-management': () => import('./reports/sales-operations-management'),
  'sales-team-leadership': () => import('./reports/sales-team-leadership'),
  'sales-eq': () => import('./reports/sales-eq'),
  'insanely-simple': () => import('./reports/insanely-simple'),
  'sales-channel': () => import('./reports/sales-channel'),
  'trusted-advisor': () => import('./reports/trusted-advisor'),
  '52-sales-management-tips': () => import('./reports/52-sales-management-tips'),
  'advantage': () => import('./reports/advantage'),
  'multipliers': () => import('./reports/multipliers'),
  'team-dysfunctions': () => import('./reports/team-dysfunctions'),
  'first-break-all-rules': () => import('./reports/first-break-all-rules'),
  'now-discover-your-strengths': () => import('./reports/now-discover-your-strengths'),
  'ask-right-questions': () => import('./reports/ask-right-questions'),
  'mindset-dweck': () => import('./reports/mindset-dweck'),
  'the-book-of-elon': () => import('./reports/the-book-of-elon'),
  'value-selling-theory': () => import('./reports/value-selling-theory'),
  'value-selling-strategy': () => import('./reports/value-selling-strategy'),
  'marketing-war': () => import('./reports/marketing-war'),
  'simplicity': () => import('./reports/simplicity'),
  'what-is-strategy': () => import('./reports/what-is-strategy'),
  'obvious': () => import('./reports/obvious'),
  'repositioning': () => import('./reports/repositioning'),
  'different': () => import('./reports/different'),
  'ten-trout-tips': () => import('./reports/ten-trout-tips'),
  'big-brand-big-problem': () => import('./reports/big-brand-big-problem'),
  'life-positioning': () => import('./reports/life-positioning'),
  'two-hour-brand': () => import('./reports/two-hour-brand'),
  'boardroom-war': () => import('./reports/boardroom-war'),
  'focus': () => import('./reports/focus'),
  'origin-brand': () => import('./reports/origin-brand'),
  'internet-rules': () => import('./reports/internet-rules'),
  'advertising-decline': () => import('./reports/advertising-decline'),
  'category-strategy': () => import('./reports/category-strategy'),
  'category-innovation': () => import('./reports/category-innovation'),
  'challenger-sale': () => import('./reports/challenger-sale'),
  'key-innovation': () => import('./reports/key-innovation'),
  'wisdom-future': () => import('./reports/wisdom-future'),
  'symbiotic-strategy': () => import('./reports/symbiotic-strategy'),
  'zhineng-zengming': () => import('./reports/zhineng-zengming'),
  'master-negotiation': () => import('./reports/master-negotiation'),
  'drive-motivation': () => import('./reports/drive-motivation'),
  'concise-expression': () => import('./reports/concise-expression'),
  'sales-marketing-unity': () => import('./reports/sales-marketing-unity'),
  'future-marketing': () => import('./reports/future-marketing'),
  'marketing-5-0-capabilities': () => import('./reports/marketing-5-0-capabilities'),
  'always-be-qualifying': () => import('./reports/always-be-qualifying'),
  'qualified-sales-leader': () => import('./reports/qualified-sales-leader'),
  'account-based-marketing': () => import('./reports/account-based-marketing'),
  'account-based-growth': () => import('./reports/account-based-growth'),
  'mastering-abm': () => import('./reports/mastering-abm')
}

export async function getBookReport(id) {
  const loader = reportModules[id]
  if (loader) {
    try {
      const mod = await loader()
      return mod.report || ''
    } catch (e) {
      console.error(`[getBookReport] load failed for ${id}`, e)
      return ''
    }
  }
  return ''
}
