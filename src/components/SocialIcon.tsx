// Icon for a social link from getSocialLinks(). Decorative: the link text names it.
export function SocialIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    Instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </>
    ),
    Facebook: <path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v4h3v7h4v-7h3l1-4h-4V7.5a.5.5 0 0 1 .5-.5H17V3Z" />,
    Pinterest: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 19 2.5-10M9 12.5c-1.5-2.500 0-5.500 3.200-5.500 2.800 0 4.300 2 3.700 4.400-.6 2.300-2.800 3.400-4.500 2.100" />
      </>
    ),
  }
  if (!paths[name]) return null
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {paths[name]}
    </svg>
  )
}
