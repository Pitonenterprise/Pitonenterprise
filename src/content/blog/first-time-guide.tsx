import Link from 'next/link'
import { INDIA_SHIPPING_INR, INTERNATIONAL_SHIPPING_INR } from '@/lib/shipping'
import { convertFromInr, formatMoney } from '@/lib/format'
import type { BlogPost } from './types'

const abroad = `${formatMoney(INTERNATIONAL_SHIPPING_INR)} (about $${Math.round(convertFromInr(INTERNATIONAL_SHIPPING_INR, 'USD'))})`

const FABRICS = [
  ['Georgette', 'Light to medium', 'Falls close to the body, pleats hold well', 'Yes, the safest first pick'],
  ['Chiffon', 'Very light', 'Soft and flowing, can slip on the shoulder', 'Yes, with a well fitted blouse'],
  ['Soft net', 'Very light', 'Airy, used mostly for party embroidery', 'Good for parties, not daily wear'],
  ['Organza', 'Light but stiff', 'Stands away from the body, structured look', 'Tricky, pleats need pinning'],
  ['Fendy satin', 'Medium, smooth', 'Glossy fall, formal shine', 'Moderate, slippery to tuck'],
  ['Linen', 'Medium', 'Crisp, breathes well, creases easily', 'Good for daytime, needs ironing'],
]

// Delivery, returns and blouse details must match /shipping and src/lib/faq.ts.
export const firstSareeGuide: BlogPost = {
  slug: 'how-to-buy-a-saree-online-first-time-guide',
  title: "How to Buy a Saree Online: A First-Time Buyer's Complete Guide",
  description:
    'Buying your first saree online? Learn how to choose fabric, length, blouse options and delivery time, with the exact checks to make before you pay.',
  published: '2026-12-29',
  productsHeading: 'Georgette sarees to start with',
  productSlugs: [
    'floral-print-georgette-saree-with-scalloped-gold-edge-and-contrast-blouse',
    'black-floral-butti-beads-work-saree-with-vine-border-and-matching-blouse',
    'black-wavy-beads-work-saree-with-scalloped-border-and-matching-blouse',
    'diamond-jaal-beads-work-saree-with-zigzag-border-and-matching-blouse',
  ],
  body: ({ priceRange }) => (
    <>
      <p>
        Buying a saree online for the first time comes down to five decisions: fabric, length, blouse option,
        occasion and delivery time. Pick a fabric that drapes easily (georgette and chiffon are the most forgiving),
        check the length and whether a blouse piece is included, choose a stitched blouse if you cannot get tailoring
        done locally, and order about 4 weeks before your event if you live outside India. At Piton Enterprise, sarees
        currently run {priceRange} plus delivery, ship worldwide, and can be returned within 7 days of delivery if
        unused.
      </p>

      <h2>Step 1: Choose a fabric you can actually drape</h2>
      <p>
        Fabric decides how the saree falls, how heavy it feels after four hours, and how much help you need to wear it.
        Beginners should start with fabrics that grip the shoulder and tuck in without slipping.
      </p>
      <div className="overflow-x-auto rounded-md border border-line bg-white" tabIndex={0} role="region" aria-label="Saree fabrics compared">
        <table className="w-full min-w-[620px] text-left text-[14.5px]">
          <thead className="bg-gold-soft/30 text-foreground">
            <tr>
              {['Fabric', 'Weight feel', 'Drape behaviour', 'Best for beginners?'].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-foreground/75">
            {FABRICS.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row" className="px-4 py-3 font-medium text-foreground">{name}</th>
                {cells.map((c) => <td key={c} className="px-4 py-3">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        If you have never worn a saree, a georgette or chiffon piece is the easiest place to start. A{' '}
        <Link href="/products/category/printed-saree">printed saree</Link> is especially forgiving, because the design
        hides small pleat mistakes.
      </p>

      <h2>Step 2: Understand length, width and the blouse piece</h2>
      <p>
        A standard saree is 5.5 metres (about 6 yards) of fabric, with a width of roughly 44 to 47 inches. Most sarees
        also include a blouse piece of about 0.8 metres, which a tailor cuts and stitches to your measurements. If you
        are taller than about 5 feet 7 inches, ask about the width, because a 47 inch width gives you more tucking room
        than a 44 inch one.
      </p>
      <p>You have three blouse options when buying online:</p>
      <ol>
        <li>
          <strong>Unstitched blouse piece included.</strong> The most flexible option, but you need a tailor and
          usually 3 to 7 days for stitching. Most of our sarees come this way. If you would like us to stitch it,{' '}
          <Link href="/contact">contact us</Link> with the product name and your measurements before you order.
        </li>
        <li>
          <strong>Saree with stitched blouse.</strong> The fastest route if your event is close. Our{' '}
          <Link href="/products/category/saree-with-stich-blouse">saree with stitched blouse</Link> category also has
          some designs with an unstitched piece, so check the product page and ask us for the blouse measurements first.
        </li>
        <li>
          <strong>Wear your own blouse.</strong> A plain gold, silver or black blouse from your wardrobe can pair with
          most sarees.
        </li>
      </ol>

      <h2>Step 3: Match the work type to the occasion</h2>
      <p>
        The type of surface work tells you where a saree belongs. Heavy{' '}
        <Link href="/products/category/beads-work-saree">beads and sequin work</Link> suits evening events and looks
        best under artificial light. Embroidery suits weddings, festivals and formal dinners.{' '}
        <Link href="/products/category/hand-work-saree">Hand work</Link>, done by hand rather than machine, gives each
        piece small natural differences. Printed sarees suit office wear, lunches and daytime events because they are
        light and simple to wear.
      </p>
      <p>
        For a first purchase, buy for the event you actually have. If you want one saree for weddings, festivals and
        dinners, a georgette saree with beads or embroidery is a versatile choice.
      </p>

      <h2>Step 4: Check delivery time before you fall in love</h2>
      <p>
        International delivery is where first-time buyers get caught. Our orders usually take 1 to 3 business days to
        process. After that, the usual delivery times are:
      </p>
      <ul>
        <li>India: 3 to 6 business days</li>
        <li>Asia and the Middle East: 5 to 10 business days</li>
        <li>Europe and the UK: 7 to 12 business days</li>
        <li>North America, Australia and the rest of the world: 8 to 15 business days</li>
      </ul>
      <p>
        Business days leave out weekends, so work backwards from your event with room to spare. Order at least 4 weeks
        ahead for the USA, Canada or Australia, and 3 to 4 weeks ahead for the UK or Europe. Add tailoring time if your
        blouse is unstitched. Customs checks can add a few days too.
      </p>
      <p>
        Count delivery in your budget as well. It is a flat {formatMoney(INDIA_SHIPPING_INR)} per order within India and {abroad} per
        order to other countries, however many sarees you buy. Your country may also charge import duty. See{' '}
        <Link href="/shipping">shipping and returns</Link> for the full details.
      </p>

      <h2>Step 5: Read the product page like a checklist</h2>
      <p>Before paying, confirm these five things:</p>
      <ul>
        <li>The fabric name</li>
        <li>The saree length</li>
        <li>Whether a blouse piece is included, and whether it is stitched</li>
        <li>How to care for it</li>
        <li>The return window and its conditions</li>
      </ul>
      <p>
        If anything is missing from a product page, ask before you order. You can{' '}
        <Link href="/contact">send us the product name</Link> and we will check it for you. We have been making sarees
        in Surat, India since 2006, and you can read more in <Link href="/about">our story</Link>.
      </p>

      <h2>A simple first order plan</h2>
      <p>
        Pick one georgette or chiffon saree in a colour you already wear in dresses. Choose a stitched blouse if your
        event is within a month, and order about 4 weeks early if you live outside India. When it arrives, check the
        colour and fabric first and keep the tags on until you are sure, because only unused sarees can be returned.
        Once you have decided to keep it, practise the pleats at home a few times before the event.
      </p>
      <p>
        You can start with <Link href="/products">all our sarees</Link>, which currently run {priceRange}.
      </p>
    </>
  ),
  faqs: ({ priceRange }) => [
    { q: 'How much should a first saree cost?', a: `Sarees at Piton Enterprise currently run ${priceRange}, plus delivery. You do not need the most expensive one for a first saree. A simple georgette design is easier to wear than a heavily worked piece.` },
    { q: 'Which fabric is easiest for a beginner?', a: 'Georgette. It is light, it grips instead of slipping, and its pleats stay in place with minimal pinning.' },
    { q: 'How long is a standard saree?', a: 'A standard saree is 5.5 metres, usually plus a blouse piece of about 0.8 metres. Width is typically 44 to 47 inches. Ask us if you need the exact size of a design.' },
    { q: 'Should I buy a stitched or unstitched blouse?', a: 'Choose stitched if your event is within a month or you have no tailor. Choose the unstitched piece if you want a custom fit and have time.' },
    { q: 'How long does delivery take to the USA?', a: 'Orders usually take 1 to 3 business days to process, then 8 to 15 business days to reach the USA. Europe and the UK take 7 to 12 business days after processing.' },
    { q: 'What if the saree does not suit me?', a: 'You can ask for a return or exchange within 7 days of delivery. The saree must be unused, unwashed and have its tags attached. You pay the return postage unless it arrived faulty or incorrect.' },
    { q: 'Can I wear a saree without help?', a: 'Yes. Practise the pleats at home for 15 to 20 minutes and keep a few safety pins ready. Most beginners find it much easier by the second or third try.' },
  ],
}
