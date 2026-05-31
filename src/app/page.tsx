import { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';
import { Product } from '@/types';

export const metadata: Metadata = {
  title: 'VOID WEAR — Streetwear Essentials',
  description: 'Premium heavyweight streetwear. Minimal branding. Maximum presence. Shop hoodies, tees, cargo pants.',
};

async function getProducts(): Promise<Product[]> {
  try {
    const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const res  = await fetch(`${base}/api/products`, { cache: 'no-store' });
    const data = await res.json();
    return data.success ? data.data : [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end grain overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-[#0a0a0a]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0e0c09] to-[#0a0a0a]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(#c8a96e 1px, transparent 1px), linear-gradient(90deg, #c8a96e 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
          {/* Glow */}
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#c8a96e]/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-20 pt-24">
          <div style={{ animation: 'fadeUp 0.7s ease 0.1s both' }}>
            <p className="text-[10px] tracking-[.4em] uppercase text-[#6b6b6b] mb-6 font-mono">
              ── New Collection ──
            </p>
          </div>
          <h1
            className="font-display text-[clamp(4rem,14vw,10rem)] leading-none text-[#f0ede8] tracking-wide uppercase"
            style={{ animation: 'fadeUp 0.7s ease 0.2s both' }}
          >
            VOID<br />
            <span className="text-[#c8a96e]">WEAR</span>
          </h1>
          <p
            className="mt-6 text-sm text-[#4a4a4a] max-w-xs leading-relaxed tracking-wide"
            style={{ animation: 'fadeUp 0.7s ease 0.35s both' }}
          >
            Premium heavyweight streetwear.<br />Minimal branding. Maximum presence.
          </p>
        </div>

        {/* Scrolling marquee */}
        <div className="absolute bottom-0 inset-x-0 border-t border-[#1a1a1a] overflow-hidden bg-[#0a0a0a] py-3">
          <div className="flex whitespace-nowrap" style={{ animation: 'marquee 20s linear infinite' }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="text-[10px] tracking-[.3em] uppercase text-[#2a2a2a] px-8 font-mono">
                Oversized Fits · Heavyweight Fabrics · Limited Runs · Street Culture
              </span>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="font-display text-4xl tracking-wider uppercase text-[#f0ede8]">
            The Drop
          </h2>
          <p className="text-xs font-mono text-[#3a3a3a]">{products.length} pieces</p>
        </div>
        <div style={{ color: 'white', fontSize: '24px' }}>
          Products loaded: {products.length}
        </div>

        <ProductGrid products={products} />
      </section>

      {/* Brand strip */}
      <section className="border-t border-b border-[#141414] bg-[#0a0a0a] py-20 text-center">
        <p className="font-display text-[clamp(2rem,8vw,6rem)] text-[#141414] tracking-[.3em] uppercase select-none">
          MADE FOR THE STREETS
        </p>
      </section>
    </div>
  );
}
