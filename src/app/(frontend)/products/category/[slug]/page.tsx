import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductListing } from '@/components/ProductListing'
import { getCategories, getCategoryBySlug, getProducts } from '@/lib/queries'
import { categoryFaqs } from '@/lib/faq'
import { listingMetadata, parsePage } from '@/lib/seo'

export const revalidate = 120

export async function generateStaticParams() {
  // Defensive: never let a build-time DB hiccup fail the whole build.
  // Pages still render on demand via ISR.
  try {
    const categories = await getCategories()
    return categories.map((c) => ({ slug: c.slug }))
  } catch {
    return []
  }
}

type SP = { sort?: string; page?: string }

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<SP>
}): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return {}
  const { totalDocs } = await getProducts({ categorySlug: slug, limit: 1 })
  return listingMetadata({
    title: category.seoTitle || category.title,
    description: category.seoDescription || `Shop ${category.title} at Piton Enterprise.`,
    path: `/products/category/${category.slug}`,
    page: parsePage((await searchParams).page),
    totalDocs,
  })
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<SP>
}) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()

  const sp = await searchParams
  const sort = (sp.sort as 'newest' | 'price-asc' | 'price-desc') || 'newest'
  const page = parsePage(sp.page)

  const { products, totalPages, totalDocs } = await getProducts({ categorySlug: slug, sort, page })
  if (page > 1 && page > totalPages) notFound()
  // The FAQ describes the whole range, not just this page of results.
  const all = totalPages > 1 ? (await getProducts({ categorySlug: slug, limit: 500 })).products : products

  return (
    <ProductListing
      eyebrow="Collection"
      title={category.title}
      products={products}
      totalDocs={totalDocs}
      page={page}
      totalPages={totalPages}
      basePath={`/products/category/${slug}`}
      sort={sort}
      faqs={categoryFaqs(slug, category.title, all)}
    />
  )
}
