import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductListing } from '@/components/ProductListing'
import { getCollections, getCollectionBySlug, getProducts } from '@/lib/queries'
import { collectionFaqs } from '@/lib/faq'
import { listingMetadata, parsePage } from '@/lib/seo'

export const revalidate = 120

export async function generateStaticParams() {
  try {
    const collections = await getCollections()
    return collections.map((c) => ({ slug: c.slug }))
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
  const collection = await getCollectionBySlug(slug)
  if (!collection) return {}
  const { totalDocs } = await getProducts({ collectionSlug: slug, limit: 1 })
  return listingMetadata({
    title: collection.seoTitle || collection.title,
    description: collection.seoDescription || collection.description || `Shop the ${collection.title} collection at Piton Enterprise.`,
    path: `/collections/${collection.slug}`,
    page: parsePage((await searchParams).page),
    totalDocs,
  })
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<SP>
}) {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug)
  if (!collection) notFound()

  const sp = await searchParams
  const sort = (sp.sort as 'newest' | 'price-asc' | 'price-desc') || 'newest'
  const page = parsePage(sp.page)

  const { products, totalPages, totalDocs } = await getProducts({ collectionSlug: slug, sort, page })
  if (page > 1 && page > totalPages) notFound()
  // The FAQ describes the whole range, not just this page of results.
  const all = totalPages > 1 ? (await getProducts({ collectionSlug: slug, limit: 500 })).products : products

  return (
    <ProductListing
      eyebrow={collection.description || 'Collection'}
      title={collection.title}
      products={products}
      totalDocs={totalDocs}
      page={page}
      totalPages={totalPages}
      basePath={`/collections/${slug}`}
      sort={sort}
      faqs={collectionFaqs(all)}
    />
  )
}
