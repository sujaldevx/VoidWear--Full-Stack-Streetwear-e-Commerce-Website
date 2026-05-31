'use client';
import Link from 'next/link';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import CartDrawer from '@/components/cart/CartDrawer';

export default function Navbar() {
  const { totalItems } = useCart();
  const [cartOpen,   setCartOpen]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [scrolled,   setScrolled]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/',       label: 'Shop' },
    { href: '/cart',   label: 'Cart' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur border-b border-[#1e1e1e]' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-display text-2xl tracking-[.25em] text-[#f0ede8] hover:text-[#c8a96e] transition-colors">
            VOID WEAR
          </Link>

          {/* Desktop links */}
          <div className="hidden sm:flex items-center gap-8">
            {navLinks.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs tracking-widest uppercase text-[#6b6b6b] hover:text-[#f0ede8] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-1 text-[#6b6b6b] hover:text-[#f0ede8] transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#c8a96e] text-black text-[9px] font-bold flex items-center justify-center rounded-full leading-none">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="sm:hidden p-1 text-[#6b6b6b] hover:text-[#f0ede8] transition-colors"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="sm:hidden bg-[#111] border-t border-[#1e1e1e] px-4 py-4 flex flex-col gap-4 animate-fade-in">
            {navLinks.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-[#6b6b6b] hover:text-[#f0ede8] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
