'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp, ShoppingBag, Package, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/hooks/useCart';
import ImageGallery from '@/components/product/ImageGallery';
import SizeSelector from '@/components/product/SizeSelector';

const SIZE_CHART = [
  { size: 'S',  chest: '96–101', length: '69', sleeve: '62' },
  { size: 'M',  chest: '102–107', length: '71', sleeve: '64' },
  { size: 'L',  chest: '108–113', length: '73', sleeve: '66' },
  { size: 'XL', chest: '114–119', length: '75', sleeve: '68' },
];

function Accordion({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-[#1e1e1e]">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#6b6b6b]">
          {icon} {title}
        </span>
        {open ? <ChevronUp size={14} className="text-[#4a4a4a]" /> : <ChevronDown size={14} className="text-[#4a4a4a]" />}
      </button>
      {open && <div className="pb-5 animate-fade-in">{children}</div>}
    </div>
  );
}

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const totalStock = Object.values(product.stock).reduce((a, b) => a + b, 0);
  const outOfStock = totalStock === 0;

  function handleAddToCart() {
    if (!selectedSize) { toast.error('Please select a size'); return; }
    setAdding(true);
    addItem({
      productId: product._id,
      name:      product.name,
      price:     product.price,
      image:     product.images[0],
      size:      selectedSize,
      quantity:  1,
      slug:      product.slug,
    });
    toast.success(`Added to cart — ${selectedSize}`);
    setTimeout(() => setAdding(false), 600);
  }

  return (
    <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-[#3a3a3a] mb-8">
        <Link href="/" className="hover:text-[#c8a96e] transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-[#6b6b6b]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <ImageGallery images={product.images} name={product.name} />

        {/* Info */}
        <div className="flex flex-col">
          {/* Category */}
          <p className="text-[10px] tracking-[.3em] uppercase text-[#4a4a4a] font-mono mb-3">
            {product.category}
          </p>

          {/* Name */}
          <h1 className="font-display text-5xl md:text-6xl tracking-wide uppercase text-[#f0ede8] leading-none mb-4">
            {product.name}
          </h1>

          {/* Price */}
          <p className="text-2xl font-mono text-[#c8a96e] mb-6">
            {formatPrice(product.price)}
          </p>

          {/* Description */}
          <div className="text-sm text-[#6b6b6b] leading-relaxed mb-8 whitespace-pre-line border-t border-[#1a1a1a] pt-6">
            {product.description}
          </div>

          {/* Stock indicator */}
          {outOfStock ? (
            <div className="tag-danger inline-block self-start mb-6">Out of Stock</div>
          ) : (
            <div className="mb-6">
              <SizeSelector
                sizes={product.sizes}
                stock={product.stock}
                selected={selectedSize}
                onSelect={setSelectedSize}
              />
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={outOfStock || adding}
            className="btn-primary w-full text-sm mb-4 h-14"
          >
            <ShoppingBag size={16} />
            {adding ? 'Added!' : outOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {/* Accordions */}
          <div className="mt-4">
            <Accordion title="Size Chart" icon={<Package size={13} />}>
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-[#1e1e1e]">
                      {['Size', 'Chest (cm)', 'Length (cm)', 'Sleeve (cm)'].map(h => (
                        <th key={h} className="py-2 pr-4 text-left text-[#3a3a3a] tracking-wider uppercase text-[9px] font-normal">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_CHART.map(row => (
                      <tr key={row.size} className={`border-b border-[#141414] ${selectedSize === row.size ? 'text-[#c8a96e]' : 'text-[#6b6b6b]'}`}>
                        <td className="py-2.5 pr-4 font-bold">{row.size}</td>
                        <td className="py-2.5 pr-4">{row.chest}</td>
                        <td className="py-2.5 pr-4">{row.length}</td>
                        <td className="py-2.5 pr-4">{row.sleeve}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-[10px] text-[#3a3a3a]">Measurements are in centimeters. Our fits are intentionally oversized.</p>
              </div>
            </Accordion>

            <Accordion title="Returns & Shipping" icon={<RotateCcw size={13} />}>
              <div className="text-xs text-[#6b6b6b] leading-relaxed space-y-3">
                <div>
                  <p className="text-[#4a4a4a] font-medium mb-1">Shipping</p>
                  <p>Standard: 5–7 business days. Free on orders over ₹2999.</p>
                </div>
                <div>
                  <p className="text-[#4a4a4a] font-medium mb-1">Returns</p>
                  <p>30-day return window. Items must be unworn, unwashed, with original tags attached. Final sale items are not eligible.</p>
                </div>
                <div>
                  <p className="text-[#4a4a4a] font-medium mb-1">Exchanges</p>
                  <p>Email support@voidwear.co with your order number to initiate an exchange.</p>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
