'use client';
import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useAdmin } from '@/hooks/useAdmin';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';

export default function AdminProductsPage() {
  const { authHeader } = useAdmin();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(d => { if (d.success) setProducts(d.data); })
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE', headers: authHeader });
      const d   = await res.json();
      if (!res.ok) throw new Error(d.error);
      setProducts(p => p.filter(x => x._id !== id));
      toast.success('Product deleted');
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Delete failed');
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="px-6 sm:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl tracking-wider uppercase text-[#f0ede8]">Products</h1>
          <p className="text-xs text-[#3a3a3a] mt-1">{products.length} items in catalog</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary text-xs">
          <Plus size={14} />
          New Product
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => <div key={i} className="h-20 shimmer bg-[#0f0f0f] border border-[#1e1e1e]" />)}
        </div>
      ) : products.length === 0 ? (
        <div className="py-24 text-center">
          <AlertCircle size={32} className="text-[#1e1e1e] mx-auto mb-4" />
          <p className="text-xs text-[#3a3a3a] tracking-widest uppercase">No products yet</p>
          <Link href="/admin/products/new" className="btn-secondary text-xs mt-6 inline-flex">
            Add your first product
          </Link>
        </div>
      ) : (
        <div className="bg-[#0f0f0f] border border-[#1e1e1e] divide-y divide-[#141414]">
          {/* Header */}
          <div className="grid grid-cols-[56px_1fr_auto_auto_auto] gap-4 px-4 py-3">
            {['', 'Product', 'Price', 'Stock', ''].map((h, i) => (
              <p key={i} className="text-[9px] tracking-widest uppercase text-[#3a3a3a]">{h}</p>
            ))}
          </div>

          {products.map(product => {
            const totalStock = Object.values(product.stock).reduce((a, b) => a + b, 0);
            return (
              <div key={product._id} className="grid grid-cols-[56px_1fr_auto_auto_auto] gap-4 items-center px-4 py-3 hover:bg-[#111] transition-colors">
                {/* Image */}
                <div className="relative w-14 h-14 bg-[#181818] overflow-hidden flex-shrink-0">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="56px" />
                </div>

                {/* Name */}
                <div>
                  <p className="text-sm text-[#f0ede8]">{product.name}</p>
                  <p className="text-xs text-[#3a3a3a] font-mono mt-0.5">{product.slug}</p>
                </div>

                {/* Price */}
                <p className="text-sm font-mono text-[#c8a96e]">{formatPrice(product.price)}</p>

                {/* Stock */}
                <span className={`tag text-[9px] ${
                  totalStock === 0 ? 'tag-danger' :
                  totalStock <= 5  ? 'tag-gold'   : 'tag-muted'
                }`}>
                  {totalStock === 0 ? 'Out' : totalStock}
                </span>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Link
                    href={`/admin/products/${product._id}`}
                    className="p-1.5 text-[#4a4a4a] hover:text-[#c8a96e] transition-colors"
                    title="Edit"
                  >
                    <Pencil size={13} />
                  </Link>
                  <button
                    onClick={() => handleDelete(product._id, product.name)}
                    disabled={deleting === product._id}
                    className="p-1.5 text-[#4a4a4a] hover:text-[#e05c5c] transition-colors disabled:opacity-30"
                    title="Delete"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
