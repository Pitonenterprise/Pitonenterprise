import type { Metadata } from 'next'
import { ProductListing } from '@/components/ProductListing'
import { notFound } from 'next/navigation'
import { getProducts } from '@/lib/queries'
import { shopFaqs } from '@/lib/faq'
import { listingMetadata, parsePage } from '@/lib/seo'

export const revalidate = 120

type SP = { sort?: string; page?: string }

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const { totalDocs } = await getProducts({ limit: 1 })
  return listingMetadata({
    title: 'Shop All Sarees',
    description:
      'Browse every Piton Enterprise saree: embroidered, printed, hand work and beads work designs with matching or stitched blouses. Shipped worldwide.',
    path: '/products',
    page: parsePage((await searchParams).page),
    totalDocs,
  })
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams
  const sort = (sp.sort as 'newest' | 'price-asc' | 'price-desc') || 'newest'
  const page = parsePage(sp.page)

  const { products, totalPages, totalDocs } = await getProducts({ sort, page })
  if (page > 1 && page > totalPages) notFound()
  // The FAQ describes the whole range, not just this page of results.
  const all = totalPages > 1 ? (await getProducts({ limit: 500 })).products : products

  return (
    <ProductListing
      eyebrow="The Collection"
      title="Shop All Sarees"
      products={products}
      totalDocs={totalDocs}
      page={page}
      totalPages={totalPages}
      basePath="/products"
      sort={sort}
      faqs={shopFaqs(all)}
    />
  )
}
