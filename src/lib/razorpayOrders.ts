import crypto from 'crypto'
import { getPayloadClient } from './payload'
import { getRazorpay } from './payments'

export type SettleResult = 'paid' | 'already-paid' | 'not-found' | 'mismatch'

// Constant-time check of a hex HMAC-SHA256 signature.
export function isValidSignature(message: string, signature: unknown, secret: string): boolean {
  if (typeof signature !== 'string') return false
  const expected = Buffer.from(crypto.createHmac('sha256', secret).update(message).digest('hex'))
  const received = Buffer.from(signature)
  return expected.length === received.length && crypto.timingSafeEqual(expected, received)
}

// Marks OUR order paid for a Razorpay order whose payment signature is already verified.
//
// Which order was paid, and for how much, comes from Razorpay (the `notes.orderId` and
// amount our server set at checkout), never from the browser. Otherwise a genuine payment
// for a cheap order could be replayed against an expensive one.
export async function settleRazorpayOrder(razorpayOrderId: string, paymentId?: string): Promise<SettleResult> {
  const razorpay = await getRazorpay()
  if (!razorpay) throw new Error('Razorpay not configured')

  const rzpOrder = await razorpay.orders.fetch(razorpayOrderId)
  const orderId = rzpOrder.notes?.orderId
  if (!orderId) return 'not-found'

  const payload = await getPayloadClient()
  const found = await payload.find({
    collection: 'orders',
    where: { id: { equals: orderId } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const order = found.docs[0]
  if (!order) return 'not-found'
  if (order.paymentStatus === 'paid') return 'already-paid'

  // `total` is repeated in the update's conditions so an order edited at this very moment
  // can't be marked paid with the old amount.
  if (rzpOrder.currency === 'INR' && Number(rzpOrder.amount) === Math.round(order.total * 100)) {
    const updated = await payload.update({
      collection: 'orders',
      where: {
        and: [
          { id: { equals: order.id } },
          { total: { equals: order.total } },
          { paymentStatus: { in: ['pending', 'failed'] } },
        ],
      },
      overrideAccess: true,
      data: { paymentStatus: 'paid', providerRef: paymentId || razorpayOrderId },
    })
    if (updated.docs.length > 0) return 'paid'
    if (updated.errors.length > 0) throw new Error(updated.errors[0].message)
  }

  // Money arrived but doesn't match the order: leave it unpaid and flag it for a human.
  console.error(
    `[razorpay] payment ${paymentId || '(unknown)'} for ${razorpayOrderId} does not match order ${order.orderNumber}. Review it in the Razorpay dashboard.`,
  )
  return 'mismatch'
}
