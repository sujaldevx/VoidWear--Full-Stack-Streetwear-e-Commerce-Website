import { NextResponse, NextRequest } from 'next/server';
import { isAdminRequest } from '@/lib/auth';

export async function GET() {
  const products = [
    {
      _id: "1",
      name: "VOID Oversized Tee",
      slug: "void-oversized-tee",
      category: "T-Shirts",
      featured: true,
      price: 999,
      stock: {
        S: 10,
        M: 15,
        L: 8,
        XL: 5
      },
      images: ["/placeholder.jpg"],
      description: "Premium oversized streetwear tee."
    },
    {
      _id: "2",
      name: "Shadow Hoodie",
      slug: "shadow-hoodie",
      category: "Hoodies",
      featured: false,
      price: 1999,
      stock: {
        S: 12,
        M: 18,
        L: 10,
        XL: 4
      },
      images: ["/placeholder.jpg"],
      description: "Heavyweight hoodie with minimal branding."
    },
    {
      _id: "3",
      name: "Chaos Cargo Pants",
      slug: "chaos-cargo-pants",
      category: "Bottoms",
      featured: true,
      price: 1499,
      stock: {
        S: 8,
        M: 12,
        L: 6,
        XL: 3
      },
      images: ["/placeholder.jpg"],
      description: "Relaxed fit cargo pants."
    },
    {
      _id: "4",
      name: "Phantom Hoodie",
      slug: "phantom-hoodie",
      category: "Hoodies",
      featured: false,
      price: 2299,
      stock: {
        S: 15,
        M: 20,
        L: 12,
        XL: 6
      },
      images: ["/placeholder.jpg"],
      description: "Premium streetwear hoodie."
    }
  ];

  return NextResponse.json({
    success: true,
    data: products
  });
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Presentation mode enabled'
  });
}