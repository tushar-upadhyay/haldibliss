import { getAdminStats, getAllOrdersAdmin, getAllProductsAdmin } from "@/lib/queries";
import { formatPrice } from "@/lib/utils";
import StatsCard from "@/components/admin/StatsCard";
import { Package, ShoppingBag, IndianRupee, TrendingUp } from "lucide-react";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { OrderStatus } from "@/types/order";

const STATUS_BADGE: Record<OrderStatus, "gold" | "spice" | "green" | "red"> = {
  pending: "gold", confirmed: "gold", processing: "spice",
  shipped: "spice", delivered: "green", cancelled: "red",
};

export default async function AdminDashboard() {
  const [stats, orders, products] = await Promise.all([
    getAdminStats(),
    getAllOrdersAdmin(),
    getAllProductsAdmin(),
  ]);

  const recentOrders = orders.slice(0, 5);
  const lowStock = products.filter((p) => p.stock < 30);

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="font-heading font-black text-2xl md:text-3xl text-spice-900 uppercase">Dashboard</h1>
        <p className="text-sm text-spice-500 mt-1">Welcome back. Here&apos;s what&apos;s brewing today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard title="Total Products" value={stats.productCount.toString()} icon={Package} accent="gold" />
        <StatsCard title="Total Orders" value={stats.orderCount.toString()} icon={ShoppingBag} accent="spice" />
        <StatsCard title="Total Revenue" value={formatPrice(stats.totalRevenue)} icon={IndianRupee} accent="green" />
        <StatsCard title="Total Stock" value={stats.totalStock.toString()} subtitle="units across all products" icon={TrendingUp} accent="gold" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border-2 border-spice-100 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-spice-100">
            <h2 className="font-heading font-bold text-spice-900 uppercase tracking-wide text-sm">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs text-haldi-600 font-semibold hover:text-haldi-700">View All →</Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-spice-400 text-center py-8">No orders yet</p>
          ) : (
            <div className="divide-y divide-spice-50">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between px-5 py-3.5">
                  <div>
                    <p className="text-sm font-bold text-spice-900">{order.id.slice(0, 12)}…</p>
                    <p className="text-xs text-spice-400">
                      {order.address.name} · {order.items.reduce((s, i) => s + i.quantity, 0)} items
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-spice-900">{formatPrice(order.total)}</p>
                    <Badge variant={STATUS_BADGE[order.status]}>{order.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stock Overview */}
        <div className="bg-white rounded-2xl border-2 border-spice-100 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-spice-100">
            <h2 className="font-heading font-bold text-spice-900 uppercase tracking-wide text-sm">
              Stock Overview {lowStock.length > 0 && <span className="text-red-500 ml-1">⚠️ {lowStock.length} low</span>}
            </h2>
            <Link href="/admin/products" className="text-xs text-haldi-600 font-semibold hover:text-haldi-700">Manage →</Link>
          </div>
          <div className="divide-y divide-spice-50">
            {products.slice(0, 6).map((p) => (
              <div key={p.id} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${p.gradient} overflow-hidden`}>
                    {p.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-sm">🌿</div>
                    )}
                  </div>
                  <p className="text-sm font-medium text-spice-900 line-clamp-1">{p.name}</p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className={`text-sm font-bold ${p.stock < 30 ? "text-red-500" : "text-green-600"}`}>{p.stock}</p>
                  <p className="text-xs text-spice-400">units</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
