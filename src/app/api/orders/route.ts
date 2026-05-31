import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id');
  if (!sessionId)
    return NextResponse.json({ success: false, error: 'Missing session_id' }, { status: 400 });

  await connectDB();
  const order = await Order.findOne({ stripeSessionId: sessionId }).lean();
  if (!order)
    return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });

  return NextResponse.json({ success: true, data: order });
}
