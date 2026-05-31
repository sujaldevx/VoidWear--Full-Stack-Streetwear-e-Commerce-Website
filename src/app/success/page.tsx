'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Order } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/hooks/useCart';

export default function SuccessPage() {
  const params   = useSearchParams();
  const sessionId = params.get('session_id');
  const { clearCart } = useCart();

  const [order,   setOrder]   = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    if (!sessionId) { setLoading(false); return; }
    clearCart();

    const poll = async (attempts = 0) => {
      try {
        const res  = await fetch(`/api/orders?session_id=${sessionId}`);
        const data = await res.json();
        if (data.success) {
          setOrder(data.data);
          setLoading(false);
        } else if (attempts < 6) {
          // Webhook may still be processing — retry up to ~6s
          setTimeout(() => poll(attempts + 1), 1000);
        } else {
          setLoading(false);
        }
      } catch {
        if (attempts < 6) setTimeout(() => poll(attempts + 1), 1000);
        else { setError('Could not load order details.'); setLoading(false); }
      }
    };

    poll();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-6 h-6 border-2 border-[#c8a96e] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs tracking-widest uppercase text-[#4a4a4a]">Confirming order…</p>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-20 h-20 bg-[#5cad7e]/10 flex items-center justify-center">
              <CheckCircle size={36} className="text-[#5cad7e]" />
            </div>
            <div className="absolute inset-0 bg-[#5cad7e]/5 animate-ping" />
          </div>
        </div>

        <div className="text-center mb-10">
          <p className="text-[10px] tracking-[.4em] uppercase text-[#4a4a4a] font-mono mb-3">Payment Confirmed</p>
          <h1 className="font-display text-5xl tracking-wider uppercase text-[#f0ede8]">Order Placed</h1>
          <p className="text-sm text-[#6b6b6b] mt-3 leading-relaxed">
            You'll receive a confirmation email shortly.
          </p>
        </div>

        {/* Order card */}
        {order && (
          <div className="bg-[#0f0f0f] border border-[#1e1e1e] p-6 mb-8">
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="text-[9px] tracking-widest uppercase text-[#3a3a3a]">Order ID</p>
                <p className="font-mono text-[#c8a96e] mt-0.5">#{String(order._id).slice(-8).toUpperCase()}</p>
              </div>
              <span className="tag-success text-[9px]">{order.orderStatus}</span>
            </div>

            <div className="space-y-3 mb-5">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between text-xs">
                  <span className="text-[#6b6b6b]">
                    {item.name} <span className="text-[#3a3a3a]">/ {item.size} × {item.quantity}</span>
                  </span>
                  <span className="font-mono text-[#f0ede8]">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#1a1a1a] pt-4 flex justify-between">
              <span className="text-xs text-[#4a4a4a] tracking-wider uppercase">Total</span>
              <span className="font-mono text-[#c8a96e]">{formatPrice(order.totalPrice)}</span>
            </div>

            {order.customerEmail && (
              <p className="text-[10px] text-[#3a3a3a] mt-4">
                Confirmation sent to <span className="text-[#4a4a4a]">{order.customerEmail}</span>
              </p>
            )}
          </div>
        )}

        {error && (
          <div className="bg-[#e05c5c]/10 border border-[#e05c5c]/20 p-4 mb-6 text-xs text-[#e05c5c]">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <Link href="/" className="btn-primary w-full justify-center">
            <Package size={15} />
            Continue Shopping
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
