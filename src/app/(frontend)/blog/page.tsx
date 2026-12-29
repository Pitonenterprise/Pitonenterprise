import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts } from '@/content/blog'
import { formatDay } from '@/lib/format'
import { breadcrumbLd, jsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Saree Guides & Blog',
  description: 'Simple guides from Piton Enterprise on buying, choosing and wearing sarees, from fabric and blouse options to delivery times.',
  alternates: { canonical: '/blog' },
}

// Scheduled articles appear on their date without a new deploy.
export const dynamic = 'force-dynamic'

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-[800px] px-6 py-16 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]))}
      />
      <header className="border-b border-line pb-6">
        <p className="text-[11px] uppercase tracking-[4px] text-gold">Piton Enterprise</p>
        <h1 className="mt-3 font-display text-4xl text-foreground md:text-5xl">Saree guides</h1>
        <p className="mt-3 leading-relaxed text-foreground/75">Simple advice on buying, choosing and wearing sarees.</p>
      </header>
      <ul className="divide-y divide-line">
        {getPosts().map((p) => (
          <li key={p.slug} className="py-8">
            <time dateTime={p.published} className="text-sm text-muted">{formatDay(p.published)}</time>
            <h2 className="mt-2 font-display text-2xl leading-snug text-foreground">
              <Link href={`/blog/${p.slug}`} className="transition hover:text-wine">{p.title}</Link>
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/75">{p.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
