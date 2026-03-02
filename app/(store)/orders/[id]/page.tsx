"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, Package } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Order, OrderStatus } from "@/types/order";
import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

const STATUS_CONFIG: Record<OrderStatus, { label: string; variant: "gold" | "spice" | "green" | "red" }> = {
  pending: { label: "Pending", variant: "gold" },
  confirmed: { label: "Confirmed", variant: "gold" },
  processing: { label: "Processing", variant: "spice" },
  shipped: { label: "Shipped", variant: "spice" },
  delivered: { label: "Delivered", variant: "green" },
  cancelled: { label: "Cancelled", variant: "red" },
};

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const orderId = useMemo(() => params?.id ?? "", [params]);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace(`/login?redirect=/orders/${orderId}`);
        return;
      }

      try {
        setLoading(true);
        setError("");
        const idToken = await user.getIdToken();
        const res = await fetch(`/api/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${idToken}` },
        });

        if (res.status === 404) {
          setOrder(null);
          setError("Order not found.");
          return;
        }

        if (!res.ok) {
          throw new Error("Failed to fetch order");
        }

        const data = (await res.json()) as Order;
        setOrder(data);
      } catch {
        setError("Could not load order details.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [orderId, router]);

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-10">
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 text-sm text-spice-500 hover:text-spice-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Orders
        </Link>

        {loading ? (
          <p className="text-sm text-spice-500">Loading order details...</p>
        ) : error || !order ? (
          <div className="bg-white rounded-2xl border-2 border-spice-100 p-8 text-center">
            <p className="font-heading font-bold text-spice-900 text-xl mb-2">Unable to load order</p>
            <p className="text-sm text-spice-500 mb-6">{error || "Order not found."}</p>
            <Link
              href="/orders"
              className="bg-spice-900 text-haldi-300 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-spice-800 transition-colors"
            >
              Go to Orders
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="font-heading font-black text-2xl text-spice-900 uppercase">Order Details</h1>
                  <p className="text-sm text-spice-500 mt-1">{order.id}</p>
                </div>
                <Badge variant={STATUS_CONFIG[order.status].variant}>
                  {STATUS_CONFIG[order.status].label}
                </Badge>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-5">
                <div className="rounded-xl bg-spice-50 border border-spice-100 p-3">
                  <p className="text-xs text-spice-500 uppercase tracking-wider mb-1">Placed On</p>
                  <p className="text-sm font-semibold text-spice-900 inline-flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-haldi-600" />
                    {new Date(order.createdAt).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <div className="rounded-xl bg-spice-50 border border-spice-100 p-3">
                  <p className="text-xs text-spice-500 uppercase tracking-wider mb-1">Total Amount</p>
                  <p className="text-sm font-semibold text-spice-900">{formatPrice(order.total)}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
              <h2 className="font-heading font-bold text-spice-900 uppercase mb-4 inline-flex items-center gap-2">
                <Package className="w-4 h-4 text-haldi-600" />
                Items
              </h2>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.productId} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.productGradient} overflow-hidden shrink-0`}>
                        {item.productImageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.productImageUrl} alt={item.productName} className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-base">🌿</div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-spice-900 line-clamp-1">{item.productName}</p>
                        <p className="text-xs text-spice-500">Qty {item.quantity} • {item.unit}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-spice-900 shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
              <h2 className="font-heading font-bold text-spice-900 uppercase mb-4 inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-haldi-600" />
                Delivery Address
              </h2>
              <p className="text-sm font-semibold text-spice-900">{order.address.name}</p>
              <p className="text-sm text-spice-700 mt-1">+91 {order.address.phone}</p>
              <p className="text-sm text-spice-700 mt-1">
                {order.address.line1}
                {order.address.line2 ? `, ${order.address.line2}` : ""}
              </p>
              <p className="text-sm text-spice-700">
                {order.address.city}, {order.address.state} - {order.address.pincode}
              </p>
            </div>

            <div className="bg-white rounded-2xl border-2 border-haldi-200 p-6">
              <h2 className="font-heading font-bold text-spice-900 uppercase mb-4">Price Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-spice-600">
                  <span>Subtotal</span>
                  <span className="text-spice-900">{formatPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-spice-600">
                  <span>Delivery Fee</span>
                  <span className="text-spice-900">{formatPrice(order.deliveryFee)}</span>
                </div>
                <div className="pt-2 border-t border-spice-100 flex justify-between font-bold text-spice-900">
                  <span>Total</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
              <h2 className="font-heading font-bold text-spice-900 uppercase mb-4">Payment Details</h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-spice-500">Payment Method</p>
                  <p className="font-semibold text-spice-900 uppercase">
                    {order.paymentMethod || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-spice-500">Payment Status</p>
                  <p className="font-semibold text-spice-900 uppercase">
                    {order.paymentStatus || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-spice-500">Gateway</p>
                  <p className="font-semibold text-spice-900">{order.paymentGateway || "N/A"}</p>
                </div>
                <div>
                  <p className="text-spice-500">Reference ID</p>
                  <p className="font-semibold text-spice-900">{order.paymentRefId || "N/A"}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-spice-500">Transaction ID</p>
                  <p className="font-mono text-xs text-spice-700 break-all">
                    {order.paymentTxnId || order.id}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
