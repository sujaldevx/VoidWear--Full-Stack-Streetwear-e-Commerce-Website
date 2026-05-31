'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, ShoppingCart, LogOut, ChevronRight } from 'lucide-react';
import { useAdmin } from '@/hooks/useAdmin';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const NAV = [
  { href: '/admin',          label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products',  icon: Package },
  { href: '/admin/orders',   label: 'Orders',    icon: ShoppingCart },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, logout } = useAdmin();
  const pathname = usePathname();
  const router   = useRouter();

  useEffect(() => {
    if (!isLoggedIn && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [isLoggedIn, pathname, router]);

  if (pathname === '/admin/login') return <>{children}</>;

  if (!isLoggedIn) return (
    <div className="pt-16 min-h-screen flex items-center justify-center">
      <div className="w-5 h-5 border-2 border-[#c8a96e] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="pt-16 min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-[#0d0d0d] border-r border-[#1a1a1a] flex flex-col fixed left-0 top-16 bottom-0 z-30">
        <div className="px-5 py-5 border-b border-[#1a1a1a]">
          <p className="text-[9px] tracking-[.3em] uppercase text-[#3a3a3a] font-mono">Dashboard</p>
          <p className="font-display text-xl tracking-wider text-[#f0ede8] mt-0.5">VOID WEAR</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== '/admin' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 text-xs tracking-widest uppercase transition-all ${
                  active
                    ? 'text-[#c8a96e] bg-[#c8a96e]/10'
                    : 'text-[#4a4a4a] hover:text-[#f0ede8] hover:bg-[#141414]'
                }`}
              >
                <Icon size={14} />
                {label}
                {active && <ChevronRight size={10} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-[#1a1a1a]">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 w-full text-xs tracking-widest uppercase text-[#3a3a3a] hover:text-[#e05c5c] transition-colors"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 ml-56 bg-[#0a0a0a] min-h-screen">
        {children}
      </main>
    </div>
  );
}
