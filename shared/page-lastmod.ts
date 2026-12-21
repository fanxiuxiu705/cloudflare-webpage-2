/**
 * 页面内容最后更新日期（lastmod）配置。
 *
 * 维护规则（AGENT.md §5.4）：
 * - 某个页面内容大幅修改后，把对应日期改为修改当天（格式 YYYY-MM-DD）。
 * - 小幅文字调整可以不改，dateModified 语义是"内容实质变更"。
 * - 新增页面时，必须在 pages 中登记该页面的路径与日期。
 * - 未登记的页面会回退到 default 日期。
 */
export const pageLastmod: { default: string; pages: Record<string, string> } = {
  default: '2026-12-05',
  pages: {
    '/': '2026-12-05',
    '/about/': '2026-12-05',
    '/contact/': '2026-12-05',
    '/cases/': '2026-12-05',
    '/insights/': '2026-12-05',
    '/services/website/': '2026-12-05',
    '/services/miniprogram/': '2026-12-05',
    '/services/app/': '2026-12-05',
    '/services/software/': '2026-12-05',
    '/services/ai-solutions/': '2026-12-05',
    '/services/seo/': '2026-12-05',
    '/cases/demo-manufacturer-website/': '2026-12-05',
    '/cases/demo-booking-miniprogram/': '2026-12-05',
    '/cases/demo-member-admin/': '2026-12-05',
    '/cases/demo-ai-knowledge-base/': '2026-12-05',
    '/insights/linfen-website-building-guide/': '2026-12-05',
    '/insights/website-seo-basics/': '2026-12-05',
    '/insights/custom-software-delivery/': '2026-12-05',
    '/insights/enterprise-ai-adoption/': '2026-12-05',
    '/insights/sme-digitalization-checklist/': '2026-12-05'
  }
}
