import type { Metadata } from 'next'
import Link from 'next/link'
import { ProductCard } from '@/components/ProductCard'
import { FaqSection } from '@/components/FaqSection'
import { HeroBanner } from '@/components/HeroBanner'
import { FLIPKART } from '@/content/marketplace'
import { getCategories, getFeaturedByCategory, getSocialLinks } from '@/lib/queries'
import { getPayloadClient } from '@/lib/payload'
import { HOME_FAQS } from '@/lib/faq'
import { jsonLd } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

export const revalidate = 120 // ISR, fast, SEO-friendly catalog pages

export const metadata: Metadata = { alternates: { canonical: '/' } }

type Slide = { url: string; alt: string }

async function getHeroImages(): Promise<Slide[]> {
  try {
    const payload = await getPayloadClient()
    const settings: any = await payload.findGlobal({ slug: 'settings', depth: 1, overrideAccess: true })
    const rows: any[] = Array.isArray(settings?.heroImages) ? settings.heroImages : []
    const slides = rows
      .map((r) => r?.image)
      .filter((img) => img && typeof img === 'object' && img.url)
      .map((img) => ({ url: img.url as string, alt: (img.alt as string) || 'Piton Enterprise' }))
    if (slides.length) return slides
    // Fallback to the deprecated single hero image, if set.
    const single = settings?.heroImage
    if (single && typeof single === 'object' && single.url) {
      return [{ url: single.url, alt: single.alt || 'Piton Enterprise' }]
    }
  } catch {}
  return []
}

export default async function Home() {
  const [categories, sections, heroImages, socialLinks] = await Promise.all([
    getCategories(),
    getFeaturedByCategory(),
    getHeroImages(),
    getSocialLinks(),
  ])

  const storeLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'OnlineStore',
        '@id': `${SITE_URL}/#store`,
        name: 'Piton Enterprise',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        foundingDate: '2006',
        ...(socialLinks.length ? { sameAs: socialLinks.map((l) => l.href) } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Piton Enterprise',
        url: SITE_URL,
        publisher: { '@id': `${SITE_URL}/#store` },
      },
    ],
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(storeLd)} />

      {/* ===== Hero banner (full-width horizontal carousel) ===== */}
      <HeroBanner images={heroImages} />

      {/* ===== Page heading ===== */}
      <section className="mx-auto max-w-[760px] px-6 py-6 text-center md:py-14">
        <h1 className="font-display text-[22px] leading-tight text-foreground md:text-[42px] md:leading-tight">
          Handcrafted Indian Sarees
        </h1>
        <p className="mt-1.5 text-[13px] leading-normal text-foreground/70 md:mt-3 md:text-[15px] md:leading-relaxed">
          Embroidered, printed, hand work and beads work sarees, shipped worldwide.
        </p>
      </section>

      {/* ===== Category strip ===== */}
      {categories.length > 0 && (
        <section className="border-y border-line bg-background">
          {/* Phones: wrapping pills, so any number of categories looks tidy. Desktop: divided row. */}
          <div className="mx-auto flex max-w-[1280px] flex-wrap justify-center gap-2.5 px-4 py-6 md:flex-nowrap md:gap-0 md:p-0">
            {categories.map((c, i) => (
              <Link
                key={c.slug}
                href={`/products/category/${c.slug}`}
                className={`group rounded-full border border-gold/40 bg-white px-4 py-2.5 text-center transition hover:bg-gold-soft/30 md:flex md:flex-1 md:flex-col md:items-center md:rounded-none md:border-0 md:border-line md:bg-transparent md:px-6 md:py-10 ${
                  i > 0 ? 'md:border-l' : ''
                }`}
              >
                <span className="font-display text-base text-foreground transition group-hover:text-wine md:text-2xl">
                  {c.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ===== Featured product sections per category ===== */}
      {sections.map(({ category, products }) => (
        <section key={category.slug} id={category.slug} className="scroll-mt-28">
          <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-8">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <h2 className="font-display text-4xl text-foreground">{category.title}</h2>
              </div>
              <Link
                href={`/products/category/${category.slug}`}
                className="hidden text-[12px] uppercase tracking-[1.5px] text-wine transition hover:text-wine-deep md:block"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <FaqSection faqs={HOME_FAQS} className="px-6 pb-16 pt-4 md:px-8 md:pb-20" />

      {/* ===== Trust strip ===== */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-6 py-12 text-center sm:grid-cols-2 md:px-8 lg:grid-cols-4">
          {[
            { t: 'Worldwide Shipping', d: 'Delivered to 60+ countries' },
            { t: 'Artisan Crafted', d: 'Directly from master weavers' },
            { t: 'Easy 7-Day Returns', d: 'Shop with confidence' },
            { t: `Rated ${FLIPKART.rating} on Flipkart`, d: `${FLIPKART.shop}, selling there for ${FLIPKART.years} years` },
          ].map((x) => (
            <div key={x.t}>
              <h3 className="font-display text-xl text-wine">{x.t}</h3>
              <p className="mt-1 text-sm text-muted">{x.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
