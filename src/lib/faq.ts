import { createHash } from 'crypto'
import { PRODUCT_FAQS } from '@/content/product-faqs'
import type { StoreProduct } from './queries'
import { INDIA_SHIPPING_INR, INTERNATIONAL_SHIPPING_INR } from './shipping'

export type Faq = { q: string; a: string }

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
const list = (items: string[]) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

// Store policy answers. Keep these in line with the /shipping and /terms pages.
const DELIVERY: Faq = {
  q: 'How much is delivery and how long does it take?',
  a: `Delivery is a flat ${inr(INDIA_SHIPPING_INR)} within India and ${inr(INTERNATIONAL_SHIPPING_INR)} to other countries. Orders are usually processed in 1-3 business days. After that, delivery takes about 3-6 business days in India and 5-15 business days elsewhere.`,
}
const RETURNS: Faq = {
  q: 'Can I return or exchange a saree?',
  a: 'Yes, you can ask for a return or exchange within 7 days of delivery. The item must be unused, unwashed and in its original condition with tags attached. You pay the return postage unless the item arrived faulty or incorrect.',
}
const PAYMENT: Faq = {
  q: 'How can I pay?',
  a: 'You can pay online by card, UPI or netbanking through Razorpay. Pay on Delivery is also offered where available. All payments are taken in Indian Rupees.',
}
const CURRENCY: Faq = {
  q: 'Why do I see prices in my own currency?',
  a: 'We show an approximate price in your currency to make browsing easier. The order itself is charged in Indian Rupees, and your bank sets the final exchange rate.',
}
const TRACKING: Faq = {
  q: 'How do I check my order status?',
  a: 'Sign in and open your account page to see your orders and their status.',
}
const CUSTOMS: Faq = {
  q: 'Will I have to pay customs duty?',
  a: 'Orders sent outside India may be charged import duty or tax by the destination country. This is not included in your order total and is paid by the person receiving the order.',
}

const STITCHING =
  'If you would like us to stitch it for you, email us through our contact page with the product name and your measurements before you order.'

const fingerprint = (text: string) => createHash('sha1').update(text.trim()).digest('hex').slice(0, 8)

function blouseFaq(title: string, description: string): Faq | null {
  const text = `${title} ${description}`.toLowerCase()
  if (!text.includes('blouse')) return null
  const kind = text.includes('contrast') ? 'contrast' : 'matching'
  const q = 'Is the blouse stitched?'
  // Blouses are unstitched unless the listing says "stitched blouse". Check "unstitched" first:
  // those descriptions also say the blouse is "shown stitched" on the model.
  if (!/unstitched/.test(text) && /\bstitched\s+blouse/.test(text)) {
    return { q, a: `Yes, this saree comes with a stitched ${kind} blouse. Please contact us for the blouse measurements before you order.` }
  }
  return {
    q,
    a: `No, you receive an unstitched ${kind} blouse piece, so it can be made to your own size. The stitched blouse in the photos is for display. ${STITCHING}`,
  }
}

// Questions for one product, always built from its current details. Designs we have written
// about get those answers first; any other product gets one from its own description.
export function productFaqs(p: StoreProduct): Faq[] {
  const description = typeof p.description === 'string' ? p.description.trim() : ''
  const written = PRODUCT_FAQS[p.slug]
  const faqs: Faq[] = []

  if (written && written.forText === fingerprint(description)) {
    faqs.push(...written.faqs)
  } else if (description) {
    const summary = description.replace(/\s+/g, ' ').match(/^.*?[.!?](?=\s|$)/)?.[0] ?? description
    faqs.push({ q: 'What is special about this design?', a: summary })
  }

  const blouse = blouseFaq(p.title, description)
  if (blouse) faqs.push(blouse)

  const colors = (p.colors ?? []).filter((c) => c.available).map((c) => c.name)
  if (colors.length > 1) {
    faqs.push({
      q: 'Which colours is it available in?',
      a: `It is available in ${colors.length} colours: ${list(colors)}. Colours can look slightly different on screen because of lighting and display settings.`,
    })
  }
  if (p.fabric) {
    const occasions = p.occasions?.length ? ` It suits ${list(p.occasions)} wear.` : ''
    const care = p.careInstructions ? ` Care: ${p.careInstructions}` : ''
    faqs.push({ q: 'What fabric is it made of?', a: `It is made of ${p.fabric}.${occasions}${care}` })
  }
  return [...faqs, DELIVERY, RETURNS]
}

const CATEGORY_FAQS: Record<string, Faq[]> = {
  'beads-work-saree': [
    { q: 'What is a beads work saree?', a: 'It is a saree decorated with small beads, often together with sequins. The beads can form an all-over pattern, small motifs called buttis, or a detailed border.' },
    { q: 'How do I look after a beads work saree?', a: 'Dry cleaning is the safest choice. Store the saree flat or loosely folded in a soft cloth, and avoid ironing directly over the beads.' },
  ],
  'hand-work-saree': [
    { q: 'What does hand work mean on a saree?', a: 'It means the decoration is added by hand rather than printed on. Our hand work sarees have details such as rose buttis, lotus motifs and branch embroidery.' },
    { q: 'Why do two hand work sarees look slightly different?', a: 'Because each one is finished by hand, small differences in the motifs are normal. They are not a defect.' },
  ],
  'printed-saree': [
    { q: 'When should I choose a printed saree?', a: 'Printed sarees are usually lighter and simpler to wear than heavily worked ones, so they suit day events, casual wear and smaller celebrations.' },
    { q: 'How do I dress up a printed saree?', a: 'Pick one colour from the print for your jewellery or blouse. A contrast blouse or a gold edge makes it look more festive.' },
  ],
  'embroidery-saree': [
    { q: 'What is an embroidery saree?', a: 'It is a saree decorated with stitched thread, zari or sequin designs, usually on the border and pallu and sometimes across the body.' },
    { q: 'How do I look after an embroidered saree?', a: 'Dry cleaning is the safest choice. Fold it with the embroidery inside and keep it in a soft cloth.' },
  ],
  'saree-with-stich-blouse': [
    { q: 'Are all the blouses in this category ready stitched?', a: 'No, not all of them. Some designs include an unstitched blouse piece. Each product page says what is included, so please check it before you order.' },
    { q: 'How do I know if a stitched blouse will fit me?', a: 'Contact us with the product name before you order, and we will tell you the blouse measurements.' },
  ],
}

// Facts about what is in a listing right now.
function rangeFaqs(name: string, products: StoreProduct[]): Faq[] {
  if (!products.length) return []
  const prices = products.map((p) => p.price)
  const [min, max] = [Math.min(...prices), Math.max(...prices)]
  const fabrics = [...new Set(products.map((p) => p.fabric).filter(Boolean))] as string[]
  return [
    {
      q: `How much does a ${name} cost?`,
      a: min === max ? `It is currently ${inr(min)}, plus delivery.` : `Prices currently run from ${inr(min)} to ${inr(max)}, plus delivery.`,
    },
    ...(fabrics.length ? [{ q: 'Which fabrics can I choose from?', a: `This range currently comes in ${list(fabrics)}.` }] : []),
  ]
}

export function categoryFaqs(slug: string, title: string, products: StoreProduct[]): Faq[] {
  return products.length ? [...(CATEGORY_FAQS[slug] ?? []), ...rangeFaqs(title.toLowerCase().replace(/\bstich\b/, 'stitched'), products), DELIVERY] : []
}

export function collectionFaqs(products: StoreProduct[]): Faq[] {
  return products.length ? [...rangeFaqs('saree in this collection', products), DELIVERY, RETURNS] : []
}

export function shopFaqs(products: StoreProduct[]): Faq[] {
  return products.length
    ? [
        { q: 'How do I choose a saree for a wedding?', a: 'Look for richer work such as zari embroidery, sequins or beads with a wide border. For a day function or a smaller event, a printed or light hand work saree is more comfortable.' },
        ...rangeFaqs('saree', products),
        { q: 'Do your sarees come with a blouse?', a: 'Yes. Most come with an unstitched blouse piece that can be made to your own size, and a few come with a stitched blouse. The product page tells you which one you get.' },
        { q: 'What does 0.8 meter blouse length mean?', a: 'It is the length of the unstitched blouse fabric: 0.8 metres is 80 cm, or about 31.5 inches. It is not the size of a finished blouse. A tailor cuts and stitches this fabric to your measurements.' },
        { q: 'Can you stitch the blouse for me?', a: 'Yes. Email us through our contact page with the product name and your measurements before you order, and we will reply with the details.' },
        PAYMENT,
        RETURNS,
      ]
    : []
}

export const HOME_FAQS: Faq[] = [
  { q: 'What does Piton Enterprise sell?', a: 'We sell Indian sarees, including embroidered, printed, hand work and beads work designs. Most come in several colours.' },
  { q: 'Do you ship sarees outside India?', a: `Yes, we ship worldwide. ${DELIVERY.a}` },
  PAYMENT,
  CURRENCY,
  RETURNS,
]

export const SHIPPING_FAQS: Faq[] = [
  { q: 'Is delivery charged per saree or per order?', a: `Per order. You pay ${inr(INDIA_SHIPPING_INR)} within India or ${inr(INTERNATIONAL_SHIPPING_INR)} to other countries, however many sarees are in the order.` },
  CUSTOMS,
  TRACKING,
  { q: 'What if my saree arrives damaged or incorrect?', a: 'Contact us within 7 days of delivery with your order number. If the item is faulty or incorrect, you do not pay the return postage.' },
]

export const CONTACT_FAQS: Faq[] = [
  { q: 'What should I include when I ask about a product?', a: 'Send us the product name or Product ID (it starts with PE-) and the colour you like, so we can answer quickly.' },
  TRACKING,
  { q: 'Can you stitch the blouse to my size?', a: 'Yes. Email us through our contact page with the product name and your measurements before you order, and we will reply with the details.' },
  { q: 'How do I start a return?', a: 'Send us your order number within 7 days of delivery and tell us what is wrong. We will explain the next step.' },
  PAYMENT,
]
