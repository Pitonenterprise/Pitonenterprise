import { BLOG_POSTS } from '@/content/blog'
import { getCategories, getProducts, getSocialLinks } from '@/lib/queries'
import { INDIA_SHIPPING_INR, INTERNATIONAL_SHIPPING_INR } from '@/lib/shipping'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-dynamic'

// Plain-text summary of the store for AI tools (https://llmstxt.org).
export async function GET() {
  const [categories, { products }, socialLinks] = await Promise.all([
    getCategories(),
    getProducts({ limit: 500 }),
    getSocialLinks(),
  ])
  const stocked = new Set(products.map((p) => p.categorySlug))
  const text = [
    '# Piton Enterprise',
    '',
    '> Indian saree store: embroidered, printed, hand work and beads work sarees, shipped worldwide.',
    '',
    `Prices are charged in Indian Rupees (INR). Shipping is a flat INR ${INDIA_SHIPPING_INR} within India and INR ${INTERNATIONAL_SHIPPING_INR} elsewhere. Returns are accepted within 7 days of delivery.`,
    '',
    '## Categories',
    ...categories
      .filter((c) => stocked.has(c.slug))
      .map((c) => `- [${c.title}](${SITE_URL}/products/category/${c.slug})`),
    '',
    '## Products',
    ...products.map(
      (p) => `- [${p.title}](${SITE_URL}/products/${p.slug}): INR ${p.price}${p.fabric ? `, ${p.fabric}` : ''}`,
    ),
    '',
    '## Guides',
    ...BLOG_POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`),
    '',
    '## Information',
    `- [Shipping and returns](${SITE_URL}/shipping)`,
    `- [Our story](${SITE_URL}/about)`,
    `- [Contact](${SITE_URL}/contact)`,
    ...socialLinks.map((l) => `- [${l.label}](${l.href})`),
    '',
  ].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
