import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import connectDB from '@/lib/db';
import Product from '@/models/Product';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' });

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { items } = await req.json() as { items: { productId: string; size: string; quantity: number }[] };

    if (!items?.length)
      return NextResponse.json({ success: false, error: 'Cart is empty' }, { status: 400 });

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product)
        return NextResponse.json({ success: false, error: `Product not found: ${item.productId}` }, { status: 400 });

      const stock = (product.stock as Map<string, number>).get(item.size) ?? 0;
      if (stock < item.quantity)
        return NextResponse.json({ success: false, error: `Not enough stock for ${product.name} (${item.size})` }, { status: 400 });

      lineItems.push({
        price_data: {
          currency: 'inr',
          product_data: {
            name: `${product.name} — ${item.size}`,
            images: [product.images[0]],
            description: product.description.slice(0, 150),
          },
          unit_amount: product.price,
        },
        quantity: item.quantity,
      });

      orderItems.push({
        productId: product._id.toString(),
        name: product.name,
        image: product.images[0],
        size: item.size,
        quantity: item.quantity,
        price: product.price,
      });
    }

    const BASE = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${BASE}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${BASE}/cancel`,
      billing_address_collection: 'required',
      shipping_address_collection: { allowed_countries: ['IN', 'US', 'GB', 'CA', 'AU', 'SG', 'AE'] },
      metadata: { orderItems: JSON.stringify(orderItems) },
    });

    return NextResponse.json({ success: true, url: session.url });
  } catch (e: unknown) {
    console.error('Checkout error:', e);
    const msg = e instanceof Error ? e.message : 'Checkout failed';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
