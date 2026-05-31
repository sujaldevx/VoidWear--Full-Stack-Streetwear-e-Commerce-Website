import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  price: number;
  description: string;
  sizes: string[];
  stock: Map<string, number>;
  images: string[];
  category: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name:        { type: String, required: true, trim: true },
    slug:        { type: String, unique: true, lowercase: true },
    price:       { type: Number, required: true, min: 0 },
    description: { type: String, required: true },
    sizes:       { type: [String], required: true },
    stock:       { type: Map, of: Number, default: {} },
    images:      { type: [String], required: true },
    category:    { type: String, default: 'apparel' },
    featured:    { type: Boolean, default: false },
  },
  { timestamps: true }
);

ProductSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
