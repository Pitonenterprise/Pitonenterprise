import { NextResponse } from 'next/server'
import { isValidSignature, settleRazorpayOrder } from '@/lib/razorpayOrders'

// Verifies Razorpay's webhook signature, then marks the matching order paid.
export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET
  if (!secret) return NextResponse.json({ error: 'Razorpay not configured' }, { status: 400 })

  const raw = await req.text()
  if (!isValidSignature(raw, req.headers.get('x-razorpay-signature'), secret)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(raw)
  if (event.event === 'payment.captured' || event.event === 'order.paid') {
    const payment = event.payload?.payment?.entity
    const rzpOrderId = payment?.order_id || event.payload?.order?.entity?.id
    if (rzpOrderId) {
      try {
        await settleRazorpayOrder(rzpOrderId, payment?.id)
      } catch (err) {
        // A non-2xx response makes Razorpay retry later.
        console.error(`[razorpay] webhook failed for ${rzpOrderId}:`, err)
        return NextResponse.json({ error: 'Temporary failure' }, { status: 500 })
      }
    }
  }

  return NextResponse.json({ received: true })
}
