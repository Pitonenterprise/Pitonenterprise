import type { Metadata } from 'next'
import { SITE_URL } from './site'
import { INDIA_SHIPPING_INR, INTERNATIONAL_SHIPPING_INR } from './shipping'

const BRAND = 'Piton Enterprise'

// The layout adds "| Piton Enterprise" to every title. Skip that when the brand is already
// there, or when the title is long enough that Google would cut the suffix off anyway.
export function pageTitle(text: string): Metadata['title'] {
  return text.toLowerCase().includes(BRAND.toLowerCase()) || text.length > 50 ? { absolute: text } : text
}

// Structured data for a <script> tag. "<" is escaped so page text can't close the tag.
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  }
}

export function parsePage(value?: string): number {
  return Math.max(1, parseInt(value || '1', 10) || 1)
}

// Metadata shared by the shop, category and collection listings. Each results page is its own
// canonical; sort order is ignored; empty listings stay out of search until they have products.
export function listingMetadata(o: {
  title: string
  description: string
  path: string
  page: number
  totalDocs: number
}): Metadata {
  const paged = o.page > 1
  return {
    title: pageTitle(paged ? `${o.title} – Page ${o.page}` : o.title),
    description: o.description,
    alternates: { canonical: paged ? `${o.path}?page=${o.page}` : o.path },
    ...(o.totalDocs === 0 ? { robots: { index: false, follow: true } } : {}),
  }
}

// Must match the /shipping page and lib/shipping.ts.
const shippingTo = (country: string | string[], fee: number, minDays: number, maxDays: number) => ({
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: fee, currency: 'INR' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: country },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: minDays, maxValue: maxDays, unitCode: 'DAY' },
  },
})

export const OFFER_POLICIES = {
  shippingDetails: [
    shippingTo('IN', INDIA_SHIPPING_INR, 3, 6),
    shippingTo('AE', INTERNATIONAL_SHIPPING_INR, 5, 10),
    shippingTo('GB', INTERNATIONAL_SHIPPING_INR, 7, 12),
    shippingTo(['US', 'CA', 'AU'], INTERNATIONAL_SHIPPING_INR, 8, 15),
  ],
  hasMerchantReturnPolicy: {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: ['IN', 'AE', 'GB', 'US', 'CA', 'AU'],
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 7,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
  },
}
