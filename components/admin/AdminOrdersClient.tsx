"use client";

import { useState } from "react";
import { Order, OrderStatus } from "@/types/order";
import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import { ChevronDown } from "lucide-react";
import { auth } from "@/lib/firebase";
import Link from "next/link";

const STATUS_CONFIG: Record<OrderStatus, { label: string; variant: "gold" | "spice" | "green" | "red" }> = {
  pending: { label: "Pending", variant: "gold" },
  confirmed: { label: "Confirmed", variant: "gold" },
  processing: { label: "Processing", variant: "spice" },
  shipped: { label: "Shipped", variant: "spice" },
  delivered: { label: "Delivered", variant: "green" },
  cancelled: { label: "Cancelled", variant: "red" },
};

const ALL_STATUSES: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrdersClient({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const updateStatus = async (orderId: string, status: OrderStatus) => {
    setUpdating(orderId + status);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        throw new Error("Unauthorized");
      }

      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        throw new Error("Failed to update order status");
      }
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
    } catch {
      alert("Failed to update order status");
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="font-heading font-black text-2xl text-spice-900 uppercase">Orders</h1>
        <p className="text-sm text-spice-500 mt-0.5">{orders.length} total orders</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${filter === "all" ? "bg-spice-900 text-haldi-300" : "bg-white border-2 border-spice-200 text-spice-600 hover:border-haldi-400"}`}
        >
          All ({orders.length})
        </button>
        {ALL_STATUSES.map((s) => {
          const count = orders.filter((o) => o.status === s).length;
          if (!count) return null;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${filter === s ? "bg-spice-900 text-haldi-300" : "bg-white border-2 border-spice-200 text-spice-600 hover:border-haldi-400"}`}
            >
              {s} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-spice-100 p-12 text-center text-spice-400">
          <p className="font-semibold">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const status = STATUS_CONFIG[order.status];
            const expanded = expandedId === order.id;

            return (
              <div key={order.id} className="bg-white rounded-2xl border-2 border-spice-100 overflow-hidden">
                <button
                  onClick={() => setExpandedId(expanded ? null : order.id)}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-spice-50 transition-colors"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div>
                      <p className="font-bold text-spice-900 text-sm">{order.id.slice(0, 16)}…</p>
                      <p className="text-xs text-spice-400">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-sm font-semibold text-spice-800">{order.address.name}</p>
                      <p className="text-xs text-spice-400">{order.address.city}, {order.address.state}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="font-bold text-spice-900 text-sm">{formatPrice(order.total)}</p>
                      <p className="text-xs text-spice-400">{order.items.reduce((s, i) => s + i.quantity, 0)} items</p>
                    </div>
                    <Badge variant={status.variant}>{status.label}</Badge>
                    <ChevronDown className={`w-4 h-4 text-spice-400 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
                  </div>
                </button>

                {expanded && (
                  <div className="border-t border-spice-100 px-5 py-4 space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-spice-500 mb-3">Order Items</p>
                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div key={item.productId} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.productGradient} overflow-hidden`}>
                                {item.productImageUrl ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img src={item.productImageUrl} alt={item.productName} className="h-full w-full object-cover" />
                                ) : (
                                  <div className="h-full w-full flex items-center justify-center text-sm">🌿</div>
                                )}
                              </div>
                              <span className="text-spice-800">{item.productName} × {item.quantity}</span>
                            </div>
                            <span className="font-bold text-spice-900">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-spice-500 mb-2">Delivery Address</p>
                      <p className="text-sm text-spice-700">{order.address.name} · +91 {order.address.phone}</p>
                      <p className="text-sm text-spice-600">{order.address.line1}{order.address.line2 ? `, ${order.address.line2}` : ""}</p>
                      <p className="text-sm text-spice-600">{order.address.city}, {order.address.state} — {order.address.pincode}</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-spice-500 mb-2">Update Status</p>
                      <div className="flex gap-2 flex-wrap">
                        {ALL_STATUSES.map((s) => (
                          <button
                            key={s}
                            onClick={() => updateStatus(order.id, s)}
                            disabled={updating === order.id + s}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 ${
                              order.status === s
                                ? "bg-spice-900 text-haldi-300"
                                : "bg-spice-100 text-spice-600 hover:bg-spice-200"
                            }`}
                          >
                            {updating === order.id + s ? "…" : s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center text-xs font-semibold text-haldi-600 hover:text-haldi-700 transition-colors"
                      >
                        View Full Details
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
