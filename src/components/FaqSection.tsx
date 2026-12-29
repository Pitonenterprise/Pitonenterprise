import type { Faq } from '@/lib/faq'
import { jsonLd } from '@/lib/seo'

// Visible questions plus matching FAQPage data. Answers are in the page even when closed.
export function FaqSection({ faqs, className = '' }: { faqs: Faq[]; className?: string }) {
  if (!faqs.length) return null
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return (
    <section aria-labelledby="faq-heading" className={`mx-auto max-w-[820px] ${className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
      <h2 id="faq-heading" className="text-center font-display text-2xl text-foreground md:text-3xl">
        Frequently asked questions
      </h2>
      <div className="mt-6 divide-y divide-line border-y border-line md:mt-8">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 transition hover:text-wine [&::-webkit-details-marker]:hidden">
              <h3 className="text-[15px] font-medium leading-snug md:text-base">{f.q}</h3>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="shrink-0 text-gold transition-transform duration-200 group-open:rotate-45">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="pb-5 pr-8 text-[14.5px] leading-relaxed text-foreground/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
