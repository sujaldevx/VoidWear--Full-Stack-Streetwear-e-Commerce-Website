import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import { isAdminRequest } from '@/lib/auth';

const VALID_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req))
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ success: true, data: orders });
}

export async function PATCH(req: NextRequest) {
  if (!isAdminRequest(req))
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  const { orderId, orderStatus } = await req.json();
  if (!VALID_STATUSES.includes(orderStatus))
    return NextResponse.json({ success: false, error: 'Invalid status' }, { status: 400 });

  await connectDB();
  const order = await Order.findByIdAndUpdate(orderId, { orderStatus }, { new: true });
  if (!order)
    return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });

  return NextResponse.json({ success: true, data: order });
}
