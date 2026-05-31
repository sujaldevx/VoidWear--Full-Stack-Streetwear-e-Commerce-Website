'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import ProductForm from '@/components/admin/ProductForm';
import { Product } from '@/types';

export default function EditProductPage() {
  const { id }  = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(d => { if (d.success) setProduct(d.data); })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="px-6 sm:px-8 py-8">
      <div className="mb-8">
        <Link href="/admin/products" className="flex items-center gap-1 text-xs text-[#4a4a4a] hover:text-[#c8a96e] transition-colors mb-4">
          <ChevronLeft size={13} />
          Back to Products
        </Link>
        <h1 className="font-display text-4xl tracking-wider uppercase text-[#f0ede8]">
          {loading ? 'Loading…' : `Edit — ${product?.name ?? 'Not Found'}`}
        </h1>
      </div>

      {loading && <div className="h-64 shimmer bg-[#0f0f0f] border border-[#1e1e1e]" />}
      {!loading && product && (
        <div className="max-w-2xl">
          <ProductForm product={product} />
        </div>
      )}
      {!loading && !product && (
        <p className="text-sm text-[#e05c5c]">Product not found.</p>
      )}
    </div>
  );
}
