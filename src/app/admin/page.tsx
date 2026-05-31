'use client';
import { useEffect, useState } from 'react';
import { Package, ShoppingCart, TrendingUp, DollarSign } from 'lucide-react';
import { useAdmin } from '@/hooks/useAdmin';
import { Order, Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

function StatCard({ label, value, icon: Icon, sub }: { label: string; value: string; icon: React.ElementType; sub?: string }) {
  return (
    <div className="bg-[#0f0f0f] border border-[#1e1e1e] p-5">
      <div className="flex items-start justify-between mb-4">
        <p className="text-[10px] tracking-widest uppercase text-[#4a4a4a]">{label}</p>
        <Icon size={14} className="text-[#3a3a3a]" />
      </div>
      <p className="font-display text-4xl tracking-wider text-[#f0ede8]">{value}</p>
      {sub && <p className="text-xs text-[#3a3a3a] mt-1">{sub}</p>}
    </div>
  );
}

export default function AdminDashboard() {
  const { authHeader } = useAdmin();
  const [orders,   setOrders]   = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/orders',  { headers: authHeader }).then(r => r.json()),
      fetch('/api/products').then(r => r.json()),
    ]).then(([o, p]) => {
      if (o.success) setOrders(o.data);
      if (p.success) setProducts(p.data);
    }).finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const revenue   = orders.filter(o => o.paymentStatus === 'paid').reduce((s, o) => s + o.totalPrice, 0);
  const paidOrders = orders.filter(o => o.paymentStatus === 'paid').length;
  const pendingOrders = orders.filter(o => o.orderStatus === 'processing').length;

  const recent = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="px-6 sm:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-wider uppercase text-[#f0ede8]">Dashboard</h1>
        <p className="text-xs text-[#3a3a3a] mt-1 font-mono">{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-[#0f0f0f] border border-[#1e1e1e] h-28 shimmer" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Revenue"       value={formatPrice(revenue)}        icon={DollarSign}  sub="Paid orders only" />
          <StatCard label="Total Orders"  value={String(orders.length)}       icon={ShoppingCart} sub={`${paidOrders} paid`} />
          <StatCard label="Processing"    value={String(pendingOrders)}       icon={TrendingUp}  sub="Need to ship" />
          <StatCard label="Products"      value={String(products.length)}     icon={Package}     sub="In catalog" />
        </div>
      )}

      {/* Recent orders */}
      <div className="bg-[#0f0f0f] border border-[#1e1e1e] p-6">
        <div className="flex items-center justify-between mb-5">
          <p className="text-xs tracking-widest uppercase text-[#6b6b6b]">Recent Orders</p>
          <Link href="/admin/orders" className="text-[10px] tracking-widest uppercase text-[#c8a96e] hover:underline">View all</Link>
        </div>

        {recent.length === 0 ? (
          <p className="text-xs text-[#2a2a2a] text-center py-8">No orders yet</p>
        ) : (
          <div className="space-y-3">
            {recent.map(order => (
              <div key={order._id} className="flex items-center justify-between text-xs border-b border-[#141414] pb-3">
                <div>
                  <p className="font-mono text-[#c8a96e]">#{String(order._id).slice(-8).toUpperCase()}</p>
                  <p className="text-[#4a4a4a] mt-0.5">{order.customerEmail}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`tag text-[9px] ${
                    order.orderStatus === 'shipped' ? 'tag-success' :
                    order.orderStatus === 'cancelled' ? 'tag-danger' : 'tag-gold'
                  }`}>{order.orderStatus}</span>
                  <span className="font-mono text-[#f0ede8]">{formatPrice(order.totalPrice)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
