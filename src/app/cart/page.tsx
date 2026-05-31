'use client';
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, clearCart } = useCart();
  const [checking, setChecking] = useState(false);

  async function handleCheckout() {
    if (!items.length) return;
    setChecking(true);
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
      setChecking(false);
    }
  }

  if (!items.length) {
    return (
      <div className="pt-16 min-h-screen flex flex-col items-center justify-center gap-6 text-center px-4">
        <ShoppingBag size={56} className="text-[#1e1e1e]" />
        <div>
          <p className="font-display text-5xl tracking-wider text-[#2a2a2a] uppercase">Empty</p>
          <p className="text-xs text-[#3a3a3a] mt-2 tracking-widest uppercase">Your cart has nothing in it</p>
        </div>
        <Link href="/" className="btn-secondary">
          Start Shopping
        </Link>
      </div>
    );
  }

  const shipping   = totalPrice >= 299900 ? 0 : 9900; // free over ₹2999
  const grandTotal = totalPrice + shipping;

  return (
    <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-baseline justify-between mb-10">
        <h1 className="font-display text-5xl tracking-wider uppercase text-[#f0ede8]">Cart</h1>
        <button onClick={() => { clearCart(); toast.success('Cart cleared'); }} className="text-xs text-[#3a3a3a] hover:text-[#e05c5c] transition-colors tracking-wide">
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col divide-y divide-[#1a1a1a]">
          {items.map(item => (
            <div key={`${item.productId}-${item.size}`} className="py-6 flex gap-4">
              <Link href={`/product/${item.slug}`} className="relative w-24 h-32 flex-shrink-0 bg-[#111] overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
              </Link>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link href={`/product/${item.slug}`}>
                    <p className="text-sm font-medium text-[#f0ede8] hover:text-[#c8a96e] transition-colors">{item.name}</p>
                  </Link>
                  <p className="text-xs text-[#4a4a4a] mt-0.5 font-mono">Size: {item.size}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-[#2a2a2a]">
                    <button onClick={() => updateQty(item.productId, item.size, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-[#6b6b6b] hover:text-[#f0ede8] hover:bg-[#1e1e1e] transition-colors">
                      <Minus size={11} />
                    </button>
                    <span className="w-8 text-center text-sm font-mono text-[#f0ede8]">{item.quantity}</span>
                    <button onClick={() => updateQty(item.productId, item.size, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-[#6b6b6b] hover:text-[#f0ede8] hover:bg-[#1e1e1e] transition-colors">
                      <Plus size={11} />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="text-sm font-mono text-[#c8a96e]">{formatPrice(item.price * item.quantity)}</p>
                    <button
                      onClick={() => { removeItem(item.productId, item.size); toast.success('Removed'); }}
                      className="p-1 text-[#3a3a3a] hover:text-[#e05c5c] transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#0f0f0f] border border-[#1e1e1e] p-6 sticky top-24">
            <p className="text-xs tracking-widest uppercase text-[#6b6b6b] mb-5">Order Summary</p>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-[#6b6b6b]">Subtotal</span>
                <span className="font-mono text-[#f0ede8]">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6b6b6b]">Shipping</span>
                <span className="font-mono text-[#f0ede8]">
                  {shipping === 0 ? <span className="text-[#5cad7e]">Free</span> : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] text-[#3a3a3a]">
                  Add {formatPrice(299900 - totalPrice)} more for free shipping
                </p>
              )}
            </div>

            <div className="border-t border-[#1e1e1e] pt-4 mb-6">
              <div className="flex justify-between">
                <span className="text-xs tracking-widest uppercase text-[#6b6b6b]">Total</span>
                <span className="text-xl font-mono text-[#c8a96e]">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button onClick={handleCheckout} disabled={checking} className="btn-primary w-full h-14">
              {checking ? 'Redirecting…' : 'Proceed to Checkout'}
              {!checking && <ArrowRight size={14} />}
            </button>

            <p className="text-[10px] text-[#3a3a3a] text-center mt-3">
              Secure checkout powered by Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
