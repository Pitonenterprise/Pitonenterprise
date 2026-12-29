import type { ReactNode } from 'react'
import type { Faq } from '@/lib/faq'
import { firstSareeGuide } from './first-time-guide'

// Live store numbers, so articles never quote an old price.
export type BlogFacts = { priceRange: string }

export type BlogPost = {
  slug: string
  title: string
  description: string
  published: string // YYYY-MM-DD
  updated?: string
  body: (facts: BlogFacts) => ReactNode
  faqs: (facts: BlogFacts) => Faq[]
  productsHeading: string
  productSlugs: string[] // shown under the article; removed ones are skipped
}

// Newest first. To add an article: create a file beside this one and list it here.
export const BLOG_POSTS: BlogPost[] = [firstSareeGuide]

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug)
