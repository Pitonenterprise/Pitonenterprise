import type { ReactNode } from 'react'
import type { Faq } from '@/lib/faq'

// Live store numbers, so articles never quote an old price.
export type BlogFacts = { priceRange: string; shippingAbroad: string }

export type BlogPost = {
  slug: string
  title: string
  description: string
  published: string // YYYY-MM-DD. A future date keeps the article hidden until that day (India time).
  updated?: string
  // Sarees shown under the article: either chosen ones or the newest from a category.
  productsHeading?: string
  productSlugs?: string[]
  productCategory?: string
} & (
  | { body: (facts: BlogFacts) => ReactNode; faqs: (facts: BlogFacts) => Faq[] }
  // Markdown subset handled by lib/markdown.tsx. {{priceRange}} and {{shippingAbroad}} are filled in live.
  // Questions go after "## FAQ" as "Q: ..." and "A: ..." lines.
  | { markdown: string }
)
