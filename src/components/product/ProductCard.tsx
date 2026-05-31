'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="block border border-[#222] p-4 rounded"
    >
      <div className="bg-[#222] aspect-[3/4] flex items-center justify-center mb-4">
        <span className="text-white text-center px-2">
          {product.name}
        </span>
      </div>

      <div>
        <p className="text-[#f0ede8] font-medium">
          {product.name}
        </p>

        <p className="text-[#666] text-sm">
          {product.category}
        </p>

        <p className="text-[#c8a96e] mt-2">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}