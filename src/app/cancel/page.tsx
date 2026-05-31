import Link from 'next/link';
import { XCircle, ShoppingBag } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = { title: 'Checkout Cancelled' };

export default function CancelPage() {
  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-sm w-full text-center">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-[#e05c5c]/10 flex items-center justify-center">
            <XCircle size={36} className="text-[#e05c5c]" />
          </div>
        </div>

        <p className="text-[10px] tracking-[.4em] uppercase text-[#4a4a4a] font-mono mb-3">Checkout Cancelled</p>
        <h1 className="font-display text-5xl tracking-wider uppercase text-[#f0ede8] mb-4">Cancelled</h1>
        <p className="text-sm text-[#6b6b6b] leading-relaxed mb-10">
          Your checkout was cancelled. Your cart items are still saved.
        </p>

        <div className="flex flex-col gap-3">
          <Link href="/cart" className="btn-primary w-full justify-center">
            <ShoppingBag size={15} />
            Return to Cart
          </Link>
          <Link href="/" className="btn-ghost w-full justify-center text-xs">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
