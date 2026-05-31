import { Metadata } from 'next';
import ProductDetail from './ProductDetail';

const products = [
  {
    _id: "1",
    name: "VOID Oversized Tee",
    slug: "void-oversized-tee",
    category: "T-Shirts",
    featured: true,
    price: 999,
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 10, M: 15, L: 8, XL: 5 },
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
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 12, M: 18, L: 10, XL: 4 },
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
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 8, M: 12, L: 6, XL: 3 },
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
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 15, M: 20, L: 12, XL: 6 },
    images: ["/placeholder.jpg"],
    description: "Premium streetwear hoodie."
  }
];

type Props = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);

  return {
    title: product?.name || 'VOID WEAR',
    description: product?.description || 'Streetwear'
  };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return (
      <div className="pt-32 text-center text-white">
        Product not found
      </div>
    );
  }

  return <ProductDetail product={product as any} />;
}