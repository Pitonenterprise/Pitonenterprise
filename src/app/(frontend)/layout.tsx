import type { Metadata } from 'next'
import { Marcellus, Jost } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { StoreProvider } from '@/components/providers/StoreProvider'
import { CurrencyProvider } from '@/components/providers/CurrencyProvider'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { SITE_URL } from '@/lib/site'

// Design system fonts, Marcellus (display serif) + Jost (body sans).
const marcellus = Marcellus({
  variable: '--font-display',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
})

const jost = Jost({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const storeName = process.env.NEXT_PUBLIC_STORE_NAME || 'Piton Enterprise'
const siteUrl = SITE_URL

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Handcrafted Indian Sarees Online | ${storeName}`,
    template: `%s | ${storeName}`,
  },
  description:
    'Shop handcrafted Indian sarees online: embroidered, printed, hand work and beads work designs with matching blouses. Shipped across India and worldwide.',
  openGraph: {
    type: 'website',
    siteName: storeName,
  },
  twitter: { card: 'summary_large_image' },
}

export default function FrontendLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${marcellus.variable} ${jost.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <GoogleAnalytics />
        <CurrencyProvider>
          <StoreProvider>
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
          </StoreProvider>
        </CurrencyProvider>
      </body>
    </html>
  )
}
