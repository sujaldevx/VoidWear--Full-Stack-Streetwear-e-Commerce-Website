import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#0a0a0a] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 sm:grid-cols-3 gap-12">

        <div>
          <p className="font-display text-2xl tracking-[.2em] text-[#f0ede8] mb-3">VOID WEAR</p>
          <p className="text-xs text-[#4a4a4a] leading-relaxed max-w-[200px]">
            Premium heavyweight streetwear. Minimal branding. Maximum presence.
          </p>
        </div>

        <div>
          <p className="text-[10px] tracking-widest uppercase text-[#3a3a3a] mb-4">Shop</p>
          <div className="flex flex-col gap-3">
            {['/', '/cart'].map((href, i) => (
              <Link key={href} href={href} className="text-xs text-[#6b6b6b] hover:text-[#f0ede8] transition-colors tracking-wide">
                {['All Products', 'Cart'][i]}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] tracking-widest uppercase text-[#3a3a3a] mb-4">Info</p>
          <div className="flex flex-col gap-3">
            <p className="text-xs text-[#6b6b6b] leading-relaxed">
              Free shipping over ₹2999.<br />Returns within 30 days.
            </p>
            <p className="text-xs text-[#4a4a4a]">support@voidwear.co</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#141414] px-4 sm:px-6 py-5 flex items-center justify-between max-w-7xl mx-auto">
        <p className="text-[10px] text-[#2a2a2a] tracking-widest uppercase">
          © {new Date().getFullYear()} Void Wear. All rights reserved.
        </p>
        <p className="text-[10px] text-[#2a2a2a] font-mono">v1.0.0</p>
      </div>
    </footer>
  );
}
