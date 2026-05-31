'use client';
import { useState } from 'react';
import { Plus, X, ImageIcon, Loader2 } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useAdmin } from '@/hooks/useAdmin';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const CATEGORIES = ['hoodies', 'tees', 'sweaters', 'bottoms', 'outerwear', 'accessories', 'apparel'];

interface Props { product?: Product; }

export default function ProductForm({ product }: Props) {
  const { authHeader } = useAdmin();
  const router = useRouter();
  const isEdit = !!product;

  const [form, setForm] = useState({
    name:        product?.name        ?? '',
    price:       product ? String(product.price) : '',
    description: product?.description ?? '',
    category:    product?.category    ?? 'apparel',
    featured:    product?.featured    ?? false,
    sizes:       product?.sizes       ?? ['S', 'M', 'L', 'XL'],
    stock:       product?.stock       ?? { S: 0, M: 0, L: 0, XL: 0 } as Record<string, number>,
    images:      product?.images      ?? [''],
  });

  const [saving, setSaving] = useState(false);

  const set = (key: keyof typeof form, val: unknown) =>
    setForm(f => ({ ...f, [key]: val }));

  function toggleSize(sz: string) {
    const next = form.sizes.includes(sz) ? form.sizes.filter(s => s !== sz) : [...form.sizes, sz];
    set('sizes', next);
    if (!form.sizes.includes(sz)) {
      set('stock', { ...form.stock, [sz]: 0 });
    }
  }

  function setStock(sz: string, val: string) {
    set('stock', { ...form.stock, [sz]: Number(val) || 0 });
  }

  function setImage(i: number, val: string) {
    const imgs = [...form.images];
    imgs[i] = val;
    set('images', imgs);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Name is required'); return; }
    if (!form.price || isNaN(Number(form.price))) { toast.error('Valid price is required'); return; }
    const images = form.images.filter(Boolean);
    if (!images.length) { toast.error('At least one image URL is required'); return; }

    setSaving(true);
    const payload = { ...form, price: Number(form.price), images };

    try {
      const url    = isEdit ? `/api/products/${product!._id}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';
      const res    = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...authHeader },
        body:    JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success(isEdit ? 'Product updated' : 'Product created');
      router.push('/admin/products');
      router.refresh();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Info */}
      <section className="bg-[#0f0f0f] border border-[#1e1e1e] p-6">
        <p className="text-[10px] tracking-widest uppercase text-[#4a4a4a] mb-5">Basic Info</p>
        <div className="space-y-4">
          <div>
            <label className="label">Product Name *</label>
            <input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Oversized Black Hoodie" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Price (in paise / smallest unit) *</label>
              <input className="input" type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)} placeholder="1999" required />
              <p className="text-[10px] text-[#3a3a3a] mt-1">e.g. 1999 = ₹19.99 | 199900 = ₹1,999</p>
            </div>
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Description *</label>
            <textarea
              className="input min-h-[120px] resize-y"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Describe the product…"
              required
            />
          </div>
          <label className="flex items-center gap-3 cursor-pointer group">
            <div
              onClick={() => set('featured', !form.featured)}
              className={`w-10 h-5 relative transition-colors ${form.featured ? 'bg-[#c8a96e]' : 'bg-[#2a2a2a]'}`}
            >
              <span className={`absolute top-0.5 w-4 h-4 bg-white transition-transform ${form.featured ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </div>
            <span className="text-xs text-[#6b6b6b] group-hover:text-[#f0ede8] transition-colors">Featured product</span>
          </label>
        </div>
      </section>

      {/* Sizes & Stock */}
      <section className="bg-[#0f0f0f] border border-[#1e1e1e] p-6">
        <p className="text-[10px] tracking-widest uppercase text-[#4a4a4a] mb-5">Sizes & Stock</p>
        <div className="flex gap-2 flex-wrap mb-6">
          {SIZES.map(sz => (
            <button
              key={sz}
              type="button"
              onClick={() => toggleSize(sz)}
              className={`h-10 w-10 text-xs font-mono border transition-all ${
                form.sizes.includes(sz)
                  ? 'border-[#c8a96e] text-[#c8a96e] bg-[#c8a96e]/10'
                  : 'border-[#2a2a2a] text-[#4a4a4a] hover:border-[#3a3a3a]'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {form.sizes.sort((a, b) => SIZES.indexOf(a) - SIZES.indexOf(b)).map(sz => (
            <div key={sz}>
              <label className="label">{sz} Stock</label>
              <input
                type="number"
                min="0"
                className="input"
                value={form.stock[sz] ?? 0}
                onChange={e => setStock(sz, e.target.value)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Images */}
      <section className="bg-[#0f0f0f] border border-[#1e1e1e] p-6">
        <p className="text-[10px] tracking-widest uppercase text-[#4a4a4a] mb-5">Images (URLs)</p>
        <div className="space-y-3">
          {form.images.map((url, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="relative w-12 h-12 bg-[#181818] flex-shrink-0 overflow-hidden">
                {url ? (
                  <Image src={url} alt="" fill className="object-cover" onError={() => {}} sizes="48px" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon size={14} className="text-[#2a2a2a]" />
                  </div>
                )}
              </div>
              <input
                className="input flex-1"
                placeholder="https://images.unsplash.com/…"
                value={url}
                onChange={e => setImage(i, e.target.value)}
              />
              {form.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => set('images', form.images.filter((_, idx) => idx !== i))}
                  className="p-2 text-[#3a3a3a] hover:text-[#e05c5c] transition-colors mt-1"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
        {form.images.length < 5 && (
          <button
            type="button"
            onClick={() => set('images', [...form.images, ''])}
            className="btn-ghost text-xs mt-4 px-0"
          >
            <Plus size={13} />
            Add Image URL
          </button>
        )}
      </section>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? <Loader2 size={14} className="animate-spin" /> : null}
          {saving ? 'Saving…' : isEdit ? 'Update Product' : 'Create Product'}
        </button>
        <button type="button" onClick={() => router.back()} className="btn-ghost">
          Cancel
        </button>
      </div>
    </form>
  );
}
