"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { Package, ChevronRight } from "lucide-react";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { Order, OrderStatus } from "@/types/order";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

const STATUS_CONFIG: Record<OrderStatus, { label: string; variant: "gold" | "spice" | "green" | "red" }> = {
  pending: { label: "Pending", variant: "gold" },
  confirmed: { label: "Confirmed", variant: "gold" },
  processing: { label: "Processing", variant: "spice" },
  shipped: { label: "Shipped", variant: "spice" },
  delivered: { label: "Delivered", variant: "green" },
  cancelled: { label: "Cancelled", variant: "red" },
};

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/login?redirect=/orders");
        return;
      }

      try {
        setLoading(true);
        setError("");
        const idToken = await user.getIdToken();
        const res = await fetch("/api/orders", {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = (await res.json()) as Order[];
        setOrders(data);
      } catch {
        setError("Could not load your orders.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-10">
        <h1 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase mb-8">
          Your Orders
        </h1>

        {loading ? (
          <div className="text-center py-20 text-spice-500 text-sm">Loading orders...</div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="font-heading font-bold text-spice-900 text-xl mb-2">Couldn&apos;t load orders</p>
            <p className="text-spice-500 text-sm mb-6">{error}</p>
            <button
              onClick={() => router.refresh()}
              className="bg-spice-900 text-haldi-300 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-spice-800 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-spice-200 mx-auto mb-4" />
            <p className="font-heading font-bold text-spice-900 text-xl mb-2">No orders yet</p>
            <p className="text-spice-500 text-sm mb-6">Start your wellness journey today.</p>
            <Link
              href="/products"
              className="bg-haldi-500 text-spice-900 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-haldi-600 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const status = STATUS_CONFIG[order.status];
              return (
                <div key={order.id} className="bg-white rounded-2xl border-2 border-spice-100 p-5 hover:border-haldi-300 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="font-bold text-spice-900 text-sm">{order.id}</p>
                      <p className="text-xs text-spice-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric", month: "long", year: "numeric",
                        })}
                      </p>
                    </div>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>

                  <div className="flex gap-2 mb-4">
                    {order.items.slice(0, 3).map((item) => (
                      <div
                        key={item.productId}
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.productGradient} overflow-hidden`}
                      >
                        {item.productImageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.productImageUrl} alt={item.productName} className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-lg">🌿</div>
                        )}
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="w-12 h-12 rounded-xl bg-spice-100 flex items-center justify-center text-xs font-bold text-spice-600">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-spice-600">
                        {order.items.reduce((s, i) => s + i.quantity, 0)} items •{" "}
                      </span>
                      <span className="font-bold text-spice-900">{formatPrice(order.total)}</span>
                    </div>
                    <Link
                      href={`/orders/${order.id}`}
                      className="flex items-center gap-1 text-xs font-semibold text-haldi-600 hover:text-haldi-700 transition-colors"
                    >
                      View Details <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
