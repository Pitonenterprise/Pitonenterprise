import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

const SITE = SITE_URL

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/', '/checkout', '/account', '/cart', '/wishlist', '/search'],
    },
    sitemap: `${SITE}/sitemap.xml`,
  }
}
