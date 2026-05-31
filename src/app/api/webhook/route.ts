import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { sendOrderConfirmation } from '@/lib/email';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' });

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig  = req.headers.get('stripe-signature');

  if (!sig)
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Webhook error';
    console.error('⚠️  Webhook signature failed:', msg);
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  await connectDB();

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;

    // Idempotency guard
    const exists = await Order.findOne({ stripeSessionId: session.id });
    if (exists) return NextResponse.json({ received: true });

    try {
      const rawItems = session.metadata?.orderItems;
      if (!rawItems) throw new Error('No orderItems in metadata');

      const orderItems = JSON.parse(rawItems);
      const addr = session.shipping_details?.address;

      const order = await Order.create({
        customerEmail:        session.customer_details?.email ?? '',
        customerName:         session.customer_details?.name  ?? '',
        items:                orderItems,
        totalPrice:           session.amount_total ?? 0,
        paymentStatus:        'paid',
        orderStatus:          'processing',
        stripeSessionId:      session.id,
        stripePaymentIntentId: typeof session.payment_intent === 'string' ? session.payment_intent : '',
        shippingAddress: addr ? {
          line1: addr.line1 ?? '', line2: addr.line2 ?? '',
          city: addr.city ?? '', state: addr.state ?? '',
          postal_code: addr.postal_code ?? '', country: addr.country ?? '',
        } : undefined,
      });

      // Decrement stock
      for (const item of orderItems) {
        const product = await Product.findById(item.productId);
        if (product) {
          const stockMap = product.stock as Map<string, number>;
          stockMap.set(item.size, Math.max(0, (stockMap.get(item.size) ?? 0) - item.quantity));
          product.markModified('stock');
          await product.save();
        }
      }

      // Fire-and-forget email
      sendOrderConfirmation(order).catch(console.error);

      console.log(`✅ Order ${order._id} created for ${order.customerEmail}`);
    } catch (e) {
      console.error('❌ Webhook processing error:', e);
      return NextResponse.json({ error: 'Order processing failed' }, { status: 500 });
    }
  }

  if (event.type === 'payment_intent.payment_failed') {
    const pi = event.data.object as Stripe.PaymentIntent;
    await Order.findOneAndUpdate({ stripePaymentIntentId: pi.id }, { paymentStatus: 'failed' });
  }

  return NextResponse.json({ received: true });
}
