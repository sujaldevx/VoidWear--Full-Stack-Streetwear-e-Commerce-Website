import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrderItem {
  productId: string;
  name: string;
  image: string;
  size: string;
  quantity: number;
  price: number;
}

export interface IOrder extends Document {
  customerEmail: string;
  customerName: string;
  items: IOrderItem[];
  totalPrice: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  stripeSessionId: string;
  stripePaymentIntentId?: string;
  shippingAddress?: {
    line1: string; line2?: string; city: string;
    state: string; postal_code: string; country: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ItemSchema = new Schema<IOrderItem>({
  productId: { type: String, required: true },
  name:      { type: String, required: true },
  image:     { type: String, required: true },
  size:      { type: String, required: true },
  quantity:  { type: Number, required: true, min: 1 },
  price:     { type: Number, required: true },
});

const OrderSchema = new Schema<IOrder>(
  {
    customerEmail:        { type: String, required: true, lowercase: true, trim: true },
    customerName:         { type: String, default: '' },
    items:                { type: [ItemSchema], required: true },
    totalPrice:           { type: Number, required: true },
    paymentStatus:        { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    orderStatus:          { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
    stripeSessionId:      { type: String, required: true, unique: true },
    stripePaymentIntentId: String,
    shippingAddress: {
      line1: String, line2: String, city: String,
      state: String, postal_code: String, country: String,
    },
  },
  { timestamps: true }
);

const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

export default Order;
