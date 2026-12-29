import type { Metadata, ResolvingMetadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FaqSection } from '@/components/FaqSection'
import { ProductCard } from '@/components/ProductCard'
import { getPost, getPosts } from '@/content/blog'
import { convertFromInr, formatMoney } from '@/lib/format'
import { Markdown, splitFaq } from '@/lib/markdown'
import { getProducts } from '@/lib/queries'
import { breadcrumbLd, jsonLd, pageTitle } from '@/lib/seo'
import { INDIA_SHIPPING_INR, INTERNATIONAL_SHIPPING_INR } from '@/lib/shipping'
import { SITE_URL } from '@/lib/site'

// Prices and products are read live.
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const base = (await parent).openGraph
  return {
    title: pageTitle(post.title),
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      siteName: base?.siteName,
      images: base?.images,
      publishedTime: post.published,
      modifiedTime: post.updated ?? post.published,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const { products } = await getProducts({ limit: 5000 })
  const prices = products.map((p) => p.price)
  const [min, max] = [Math.min(...prices), Math.max(...prices)]
  const usd = (inr: number) => `$${Math.round(convertFromInr(inr, 'USD'))}`
  const facts = {
    priceRange: prices.length
      ? `from ${formatMoney(min)} to ${formatMoney(max)} (about ${usd(min)} to ${usd(max)})`
      : 'at the prices shown on each product page',
    shippingAbroad: `${formatMoney(INTERNATIONAL_SHIPPING_INR)} (about ${usd(INTERNATIONAL_SHIPPING_INR)})`,
  }
  const featured = post.productSlugs
    ? post.productSlugs.flatMap((slug) => products.find((p) => p.slug === slug) ?? [])
    : products.filter((p) => p.categorySlug === post.productCategory).slice(0, 4)
  // The next three in the list, wrapping round, so every article gets linked from others.
  const posts = getPosts()
  const at = posts.findIndex((p) => p.slug === post.slug)
  const more = [...posts.slice(at + 1), ...posts.slice(0, at)].slice(0, 3)
  const parsed =
    'markdown' in post
      ? splitFaq(post.markdown.replaceAll('{{priceRange}}', facts.priceRange).replaceAll('{{shippingAbroad}}', facts.shippingAbroad))
      : null
  const url = `${SITE_URL}/blog/${post.slug}`
  const publisher = { '@type': 'Organization', name: 'Piton Enterprise', url: SITE_URL, logo: `${SITE_URL}/logo.png` }
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: featured.flatMap((p) => p.image?.url ?? []).slice(0, 1),
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    author: publisher,
    publisher,
    mainEntityOfPage: url,
  }

  return (
    <main className="py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(article)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        )}
      />
      <article className="mx-auto max-w-[800px] px-6 md:px-8">
        <header className="mb-8 border-b border-line pb-6">
          <Link href="/blog" className="text-[11px] uppercase tracking-[3px] text-gold transition hover:text-wine">
            Saree guides
          </Link>
          <h1 className="mt-3 font-display text-[28px] leading-tight text-foreground md:text-[42px]">{post.title}</h1>
          <p className="mt-3 text-sm text-muted">
            By Piton Enterprise
          </p>
        </header>
        <div className="space-y-5 text-foreground/75 [&_a]:text-wine [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:leading-snug [&_h2]:text-foreground [&_li]:leading-[1.8] [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-5 [&_p]:leading-[1.85] [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {'body' in post && post.body(facts)}
          {parsed && (
            <>
              <Markdown text={parsed.text} />
              <p className="border-t border-line pt-6">
                Our sarees currently run {facts.priceRange}. Delivery is a flat {formatMoney(INDIA_SHIPPING_INR)} per order
                within India and {facts.shippingAbroad} to other countries. See{' '}
                <Link href="/shipping">shipping and returns</Link> for delivery times and return conditions.
              </p>
            </>
          )}
        </div>
      </article>

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="mx-auto mt-16 max-w-[1280px] px-6 md:px-8">
          <h2 id="featured-heading" className="text-center font-display text-2xl text-foreground md:text-3xl">
            {post.productsHeading ?? 'Sarees you may like'}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}

      <FaqSection faqs={'faqs' in post ? post.faqs(facts) : (parsed?.faqs ?? [])} className="mt-16 px-6 md:px-8" />

      {more.length > 0 && (
        <nav aria-labelledby="more-heading" className="mx-auto mt-16 max-w-[800px] px-6 md:px-8">
          <h2 id="more-heading" className="font-display text-2xl text-foreground">More saree guides</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block py-4 leading-snug transition hover:text-wine">{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </main>
  )
}
