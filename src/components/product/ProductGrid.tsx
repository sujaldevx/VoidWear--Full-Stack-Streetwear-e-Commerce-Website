import { Product } from '@/types';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';

interface Props {
  products?: Product[];
  loading?: boolean;
}

export default function ProductGrid({ products, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
        {Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="py-32 text-center">
        <p className="font-display text-4xl text-[#1e1e1e] tracking-wider">NO PRODUCTS</p>
        <p className="text-xs text-[#3a3a3a] mt-3 tracking-widest uppercase">Check back soon</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
      {products.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
    </div>
  );
}
