'use client';
import { useEffect, useState } from 'react';
import { ChevronDown, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAdmin } from '@/hooks/useAdmin';
import { Order, OrderStatus } from '@/types';
import { formatPrice } from '@/lib/utils';

const STATUS_OPTIONS: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const STATUS_STYLE: Record<OrderStatus, string> = {
  pending:    'tag-muted',
  processing: 'tag-gold',
  shipped:    'tag-success',
  delivered:  'tag-success',
  cancelled:  'tag-danger',
};

function OrderRow({ order, onStatusChange }: { order: Order; onStatusChange: (id: string, s: OrderStatus) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#141414]">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full grid grid-cols-[1fr_auto_auto_auto_auto] gap-3 items-center px-4 py-3 hover:bg-[#111] transition-colors text-left"
      >
        <div>
          <p className="font-mono text-xs text-[#c8a96e]">#{String(order._id).slice(-8).toUpperCase()}</p>
          <p className="text-xs text-[#4a4a4a] mt-0.5">{order.customerEmail}</p>
        </div>
        <span className={`tag text-[9px] ${
          order.paymentStatus === 'paid' ? 'tag-success' :
          order.paymentStatus === 'failed' ? 'tag-danger' : 'tag-muted'
        }`}>
          {order.paymentStatus}
        </span>
        <span className={`tag text-[9px] ${STATUS_STYLE[order.orderStatus]}`}>
          {order.orderStatus}
        </span>
        <span className="font-mono text-sm text-[#f0ede8]">{formatPrice(order.totalPrice)}</span>
        <ChevronDown size={13} className={`text-[#3a3a3a] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="px-4 pb-5 pt-1 bg-[#0d0d0d] border-t border-[#141414] animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Items */}
            <div>
              <p className="text-[9px] tracking-widest uppercase text-[#3a3a3a] mb-3">Items</p>
              <div className="space-y-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="text-[#6b6b6b]">{item.name} / {item.size} × {item.quantity}</span>
                    <span className="font-mono text-[#f0ede8]">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div>
              <p className="text-[9px] tracking-widest uppercase text-[#3a3a3a] mb-3">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map(s => (
                  <button
                    key={s}
                    onClick={() => onStatusChange(order._id, s)}
                    disabled={order.orderStatus === s}
                    className={`text-[9px] tracking-widest uppercase px-3 py-1.5 border transition-all ${
                      order.orderStatus === s
                        ? 'border-[#c8a96e] text-[#c8a96e] bg-[#c8a96e]/10 cursor-default'
                        : 'border-[#2a2a2a] text-[#4a4a4a] hover:border-[#4a4a4a] hover:text-[#f0ede8]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {order.shippingAddress && (
                <div className="mt-4">
                  <p className="text-[9px] tracking-widest uppercase text-[#3a3a3a] mb-2">Ship To</p>
                  <p className="text-xs text-[#4a4a4a] leading-relaxed">
                    {order.shippingAddress.line1}<br />
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postal_code}<br />
                    {order.shippingAddress.country}
                  </p>
                </div>
              )}

              <p className="text-[10px] text-[#2a2a2a] font-mono mt-4">
                {new Date(order.createdAt).toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminOrdersPage() {
  const { authHeader } = useAdmin();
  const [orders,  setOrders]  = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState<'all' | OrderStatus>('all');

  const load = () => {
    setLoading(true);
    fetch('/api/admin/orders', { headers: authHeader })
      .then(r => r.json())
      .then(d => { if (d.success) setOrders(d.data); })
      .finally(() => setLoading(false));
  };

  useEffect(load, []); // eslint-disable-line

  async function handleStatusChange(orderId: string, orderStatus: OrderStatus) {
    try {
      const res  = await fetch('/api/admin/orders', {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json', ...authHeader },
        body:    JSON.stringify({ orderId, orderStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOrders(o => o.map(x => x._id === orderId ? { ...x, orderStatus } : x));
      toast.success(`Order marked as ${orderStatus}`);
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Update failed');
    }
  }

  const FILTERS: ('all' | OrderStatus)[] = ['all', ...STATUS_OPTIONS];
  const visible = filter === 'all' ? orders : orders.filter(o => o.orderStatus === filter);

  return (
    <div className="px-6 sm:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl tracking-wider uppercase text-[#f0ede8]">Orders</h1>
          <p className="text-xs text-[#3a3a3a] mt-1">{orders.length} total orders</p>
        </div>
        <button onClick={load} className="btn-ghost text-xs gap-2" title="Refresh">
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 flex-wrap mb-6">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-[9px] tracking-widest uppercase px-3 py-1.5 border transition-all ${
              filter === f
                ? 'border-[#c8a96e] text-[#c8a96e] bg-[#c8a96e]/10'
                : 'border-[#1e1e1e] text-[#4a4a4a] hover:border-[#2a2a2a] hover:text-[#6b6b6b]'
            }`}
          >
            {f === 'all' ? `All (${orders.length})` : `${f} (${orders.filter(o => o.orderStatus === f).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1,2,3].map(i => <div key={i} className="h-14 shimmer bg-[#0f0f0f] border border-[#1e1e1e]" />)}
        </div>
      ) : visible.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-xs text-[#2a2a2a] tracking-widest uppercase">No orders found</p>
        </div>
      ) : (
        <div className="bg-[#0f0f0f] border border-[#1e1e1e]">
          <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-3 px-4 py-2 border-b border-[#1a1a1a]">
            {['Order', 'Payment', 'Status', 'Total', ''].map((h, i) => (
              <p key={i} className="text-[9px] tracking-widest uppercase text-[#2a2a2a]">{h}</p>
            ))}
          </div>
          {visible.map(order => (
            <OrderRow key={order._id} order={order} onStatusChange={handleStatusChange} />
          ))}
        </div>
      )}
    </div>
  );
}
