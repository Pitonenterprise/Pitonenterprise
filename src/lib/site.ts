const LIVE_URL = 'https://www.pitonenterprise.com'

// Public address of the store, without a trailing slash. Used for the sitemap, robots.txt,
// canonical links and structured data, so a wrong value hides the site from search engines.
// A missing, placeholder or (in production) localhost setting falls back to the live domain.
function resolveSiteUrl(): string {
  const value = (process.env.NEXT_PUBLIC_SERVER_URL || '').trim().replace(/\/+$/, '')
  if (process.env.NODE_ENV !== 'production' && !value) return 'http://localhost:3000'
  if (!/^https?:\/\//i.test(value) || /your-project/i.test(value)) return LIVE_URL
  if (process.env.NODE_ENV === 'production' && /\/\/localhost\b/i.test(value)) return LIVE_URL
  return value
}

export const SITE_URL = resolveSiteUrl()
