import { NextResponse } from 'next/server'
import { isValidSignature, settleRazorpayOrder } from '@/lib/razorpayOrders'

// Verifies a Razorpay payment signature after the popup completes, then marks the matching
// order paid. (The webhook is a second, independent confirmation.) A bad signature changes
// nothing: this endpoint is public, so it must not be able to fail someone's order.
export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_KEY_SECRET
  if (!secret) return NextResponse.json({ error: 'Razorpay not configured' }, { status: 400 })

  let body: {
    razorpay_order_id?: string
    razorpay_payment_id?: string
    razorpay_signature?: string
  }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json({ error: 'Missing payment details' }, { status: 400 })
  }
  if (!isValidSignature(`${razorpay_order_id}|${razorpay_payment_id}`, razorpay_signature, secret)) {
    return NextResponse.json({ error: 'Payment verification failed' }, { status: 400 })
  }

  try {
    const result = await settleRazorpayOrder(razorpay_order_id, razorpay_payment_id)
    if (result === 'paid' || result === 'already-paid') return NextResponse.json({ ok: true })
  } catch (err) {
    console.error(`[razorpay] could not confirm ${razorpay_payment_id}:`, err)
  }
  return NextResponse.json(
    {
      error: `We received your payment but could not confirm the order yet. Please don't pay again. Contact us with payment ID ${razorpay_payment_id}.`,
    },
    { status: 409 },
  )
}
