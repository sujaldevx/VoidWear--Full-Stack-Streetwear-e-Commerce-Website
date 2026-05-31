import connectDB from './db';
import Product from '../models/Product';

const SEED_PRODUCTS = [
  {
    name: 'Oversized Black Hoodie',
    slug: 'oversized-black-hoodie',
    price: 1999,
    description: `Premium heavyweight oversized hoodie with minimal branding. Crafted from 400GSM fleece-cotton blend for maximum comfort and street presence.

Drop-shoulder silhouette with kangaroo pocket, ribbed cuffs and hem. Pre-washed for a lived-in feel from day one. The only hoodie you'll ever need.`,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { S: 10, M: 15, L: 8, XL: 5 },
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=900&q=85&fit=crop',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=85&fit=crop',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=900&q=85&fit=crop',
    ],
    category: 'hoodies',
    featured: true,
  },
  {
    name: 'Street Graphic Tee',
    slug: 'street-graphic-tee',
    price: 999,
    description: `Cotton streetwear t-shirt with bold front print. 100% ring-spun cotton, 200GSM heavyweight fabric that holds its shape wash after wash.

Boxy relaxed cut, crew neck, and reinforced seams. The graphic is screen-printed with water-based inks built to last.`,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { S: 20, M: 25, L: 10, XL: 5 },
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=85&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=900&q=85&fit=crop',
    ],
    category: 'tees',
    featured: true,
  },
  {
    name: 'Cargo Pants Utility Fit',
    slug: 'cargo-pants-utility-fit',
    price: 2499,
    description: `Relaxed fit cargo pants with multiple pockets. Durable ripstop canvas, adjustable waistband, and tapered leg opening that hits the ankle clean.

Six-pocket configuration including two deep cargo side pockets. Zip fly with button closure. Built for the city, styled for everything.`,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { S: 5, M: 10, L: 12, XL: 6 },
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&q=85&fit=crop',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=900&q=85&fit=crop',
    ],
    category: 'bottoms',
    featured: false,
  },
  {
    name: 'Acid Wash Crewneck',
    slug: 'acid-wash-crewneck',
    price: 1499,
    description: `Vintage-inspired acid wash crewneck with raw edge details. Each piece is individually treated — no two are identical.

Heavyweight fleece interior, brushed soft hand-feel, dropped shoulders. A wearable piece of art that gets better with age.`,
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { S: 8, M: 12, L: 7, XL: 4 },
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=900&q=85&fit=crop',
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=900&q=85&fit=crop',
    ],
    category: 'sweaters',
    featured: true,
  },
];

export async function seedDatabase() {
  await connectDB();
  const count = await Product.countDocuments();
  if (count > 0) {
    console.log(`ℹ️  Skipping seed — ${count} products already in DB`);
    return;
  }
  await Product.insertMany(SEED_PRODUCTS);
  console.log(`✅ Seeded ${SEED_PRODUCTS.length} products`);
}
