import ProductForm from '@/components/admin/ProductForm';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function NewProductPage() {
  return (
    <div className="px-6 sm:px-8 py-8">
      <div className="mb-8">
        <Link href="/admin/products" className="flex items-center gap-1 text-xs text-[#4a4a4a] hover:text-[#c8a96e] transition-colors mb-4">
          <ChevronLeft size={13} />
          Back to Products
        </Link>
        <h1 className="font-display text-4xl tracking-wider uppercase text-[#f0ede8]">New Product</h1>
      </div>
      <div className="max-w-2xl">
        <ProductForm />
      </div>
    </div>
  );
}
