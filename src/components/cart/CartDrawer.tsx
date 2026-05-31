'use client';
import { X, ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Props { open: boolean; onClose: () => void; }

export default function CartDrawer({ open, onClose }: Props) {
  const { items, removeItem, updateQty, totalPrice, totalItems } = useCart();

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  async function handleCheckout() {
    if (!items.length) return;
    try {
      const res  = await fetch('/api/checkout', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ items: items.map(i => ({ productId: i.productId, size: i.size, quantity: i.quantity })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.href = data.url;
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Checkout failed');
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-[#0f0f0f] border-l border-[#1e1e1e] flex flex-col transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e1e1e]">
          <div className="flex items-center gap-2">
            <ShoppingBag size={16} className="text-[#c8a96e]" />
            <span className="text-xs tracking-widest uppercase text-[#f0ede8]">Cart</span>
            {totalItems > 0 && (
              <span className="text-xs font-mono text-[#6b6b6b]">({totalItems})</span>
            )}
          </div>
          <button onClick={onClose} className="p-1 text-[#4a4a4a] hover:text-[#f0ede8] transition-colors" aria-label="Close cart">
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
              <ShoppingBag size={40} className="text-[#1e1e1e]" />
              <p className="text-sm text-[#3a3a3a] tracking-wide">Your cart is empty</p>
              <button onClick={onClose} className="text-xs tracking-widest uppercase text-[#c8a96e] hover:underline">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#1a1a1a]">
              {items.map(item => (
                <div key={`${item.productId}-${item.size}`} className="py-4 flex gap-3">
                  {/* Thumb */}
                  <Link href={`/product/${item.slug}`} onClick={onClose} className="relative w-16 h-20 flex-shrink-0 bg-[#181818] overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.slug}`} onClick={onClose}>
                      <p className="text-sm text-[#f0ede8] leading-snug hover:text-[#c8a96e] transition-colors line-clamp-2">{item.name}</p>
                    </Link>
                    <p className="text-xs text-[#4a4a4a] mt-1 font-mono">Size: {item.size}</p>
                    <p className="text-xs text-[#c8a96e] font-mono mt-1">{formatPrice(item.price)}</p>

                    <div className="flex items-center justify-between mt-2">
                      {/* Qty */}
                      <div className="flex items-center border border-[#2a2a2a]">
                        <button
                          onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#6b6b6b] hover:text-[#f0ede8] hover:bg-[#1e1e1e] transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="w-7 text-center text-xs font-mono text-[#f0ede8]">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#6b6b6b] hover:text-[#f0ede8] hover:bg-[#1e1e1e] transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => { removeItem(item.productId, item.size); toast.success('Removed'); }}
                        className="p-1 text-[#3a3a3a] hover:text-[#e05c5c] transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#1e1e1e] px-5 py-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs tracking-widest uppercase text-[#6b6b6b]">Total</span>
              <span className="text-lg font-mono text-[#c8a96e]">{formatPrice(totalPrice)}</span>
            </div>
            <button onClick={handleCheckout} className="btn-primary w-full">
              Checkout
            </button>
            <Link href="/cart" onClick={onClose} className="btn-ghost w-full text-xs">
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
