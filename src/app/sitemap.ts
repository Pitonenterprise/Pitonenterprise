import type { MetadataRoute } from 'next'
import { getCategories, getCollections, getProducts } from '@/lib/queries'
import { BLOG_POSTS } from '@/content/blog'
import { SITE_URL } from '@/lib/site'

const SITE = SITE_URL

// Generated fresh from the database on each request, so newly added products/categories
// appear automatically with no manual edits.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, collections, { products }] = await Promise.all([
    getCategories(),
    getCollections(),
    getProducts({ limit: 5000 }),
  ])

  // Empty categories and collections are left out until they have products.
  const stocked = new Set(products.map((p) => p.categorySlug))
  const collectionCounts = await Promise.all(
    collections.map((c) => getProducts({ collectionSlug: c.slug, limit: 1 }).then((r) => r.totalDocs)),
  )

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE}/products`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE}/collections`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/blog`, changeFrequency: 'weekly', priority: 0.6 },
    ...BLOG_POSTS.map((p) => ({
      url: `${SITE}/blog/${p.slug}`,
      lastModified: new Date(p.updated ?? p.published),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    { url: `${SITE}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/shipping`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const categoryRoutes: MetadataRoute.Sitemap = categories.filter((c) => stocked.has(c.slug)).map((c) => ({
    url: `${SITE}/products/category/${c.slug}`,
    lastModified: c.updatedAt ? new Date(c.updatedAt) : undefined,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const collectionRoutes: MetadataRoute.Sitemap = collections.filter((_, i) => collectionCounts[i] > 0).map((c) => ({
    url: `${SITE}/collections/${c.slug}`,
    lastModified: c.updatedAt ? new Date(c.updatedAt) : undefined,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE}/products/${p.slug}`,
    images: p.image?.url ? [p.image.url] : undefined,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...categoryRoutes, ...collectionRoutes, ...productRoutes]
}
