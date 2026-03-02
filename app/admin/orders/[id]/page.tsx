import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Package, User } from "lucide-react";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import { OrderStatus } from "@/types/order";
import { unstable_noStore as noStore } from "next/cache";

const STATUS_CONFIG: Record<OrderStatus, { label: string; variant: "gold" | "spice" | "green" | "red" }> = {
  pending: { label: "Pending", variant: "gold" },
  confirmed: { label: "Confirmed", variant: "gold" },
  processing: { label: "Processing", variant: "spice" },
  shipped: { label: "Shipped", variant: "spice" },
  delivered: { label: "Delivered", variant: "green" },
  cancelled: { label: "Cancelled", variant: "red" },
};

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  noStore();
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!order) notFound();

  const status = order.status.toLowerCase() as OrderStatus;
  const subtotal = order.subtotal / 100;
  const deliveryFee = order.deliveryFee / 100;
  const total = order.total / 100;

  return (
    <div className="max-w-4xl space-y-6">
      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-2 text-sm text-spice-500 hover:text-spice-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </Link>

      <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-heading font-black text-2xl text-spice-900 uppercase">Order Details</h1>
            <p className="text-sm text-spice-500 mt-1">{order.id}</p>
          </div>
          <Badge variant={STATUS_CONFIG[status].variant}>{STATUS_CONFIG[status].label}</Badge>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-5">
          <div className="rounded-xl bg-spice-50 border border-spice-100 p-4">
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
          <div className="rounded-xl bg-spice-50 border border-spice-100 p-4">
            <p className="text-xs text-spice-500 uppercase tracking-wider mb-1">Order Value</p>
            <p className="text-sm font-semibold text-spice-900">{formatPrice(total)}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
        <h2 className="font-heading font-bold text-spice-900 uppercase mb-4 inline-flex items-center gap-2">
          <User className="w-4 h-4 text-haldi-600" />
          Customer Details
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-spice-500">Placed By</p>
            <p className="font-semibold text-spice-900">{order.user.name || order.name}</p>
          </div>
          <div>
            <p className="text-spice-500">Mobile</p>
            <p className="font-semibold text-spice-900">{order.phone}</p>
          </div>
          <div>
            <p className="text-spice-500">Account Phone</p>
            <p className="font-semibold text-spice-900">{order.user.phone}</p>
          </div>
          <div>
            <p className="text-spice-500">Email</p>
            <p className="font-semibold text-spice-900">{order.user.email || "Not provided"}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-spice-500">User ID</p>
            <p className="font-mono text-xs text-spice-700 break-all">{order.userId}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
        <h2 className="font-heading font-bold text-spice-900 uppercase mb-4">Payment Details</h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-spice-500">Payment Method</p>
            <p className="font-semibold text-spice-900">{order.paymentMethod}</p>
          </div>
          <div>
            <p className="text-spice-500">Payment Status</p>
            <p className="font-semibold text-spice-900">{order.paymentStatus}</p>
          </div>
          <div>
            <p className="text-spice-500">Gateway</p>
            <p className="font-semibold text-spice-900">{order.paymentGateway || "N/A"}</p>
          </div>
          <div>
            <p className="text-spice-500">Gateway Reference</p>
            <p className="font-semibold text-spice-900">{order.paymentRefId || "N/A"}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-spice-500">Transaction ID</p>
            <p className="font-mono text-xs text-spice-700 break-all">{order.paymentTxnId || order.id}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
        <h2 className="font-heading font-bold text-spice-900 uppercase mb-4 inline-flex items-center gap-2">
          <MapPin className="w-4 h-4 text-haldi-600" />
          Delivery Address
        </h2>
        <p className="text-sm font-semibold text-spice-900">{order.name}</p>
        <p className="text-sm text-spice-700 mt-1">+91 {order.phone}</p>
        <p className="text-sm text-spice-700 mt-1">
          {order.line1}
          {order.line2 ? `, ${order.line2}` : ""}
        </p>
        <p className="text-sm text-spice-700">
          {order.city}, {order.state} - {order.pincode}
        </p>
      </div>

      <div className="bg-white rounded-2xl border-2 border-spice-100 p-6">
        <h2 className="font-heading font-bold text-spice-900 uppercase mb-4 inline-flex items-center gap-2">
          <Package className="w-4 h-4 text-haldi-600" />
          Ordered Items
        </h2>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.product.gradient} overflow-hidden shrink-0`}>
                  {item.product.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.product.imageUrl} alt={item.product.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-base">🌿</div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-spice-900 line-clamp-1">{item.product.name}</p>
                  <p className="text-xs text-spice-500">Qty {item.quantity} • {item.product.unit}</p>
                </div>
              </div>
              <p className="text-sm font-bold text-spice-900 shrink-0">
                {formatPrice((item.price / 100) * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border-2 border-haldi-200 p-6">
        <h2 className="font-heading font-bold text-spice-900 uppercase mb-4">Price Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-spice-600">
            <span>Subtotal</span>
            <span className="text-spice-900">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-spice-600">
            <span>Delivery Fee</span>
            <span className="text-spice-900">{formatPrice(deliveryFee)}</span>
          </div>
          <div className="pt-2 border-t border-spice-100 flex justify-between font-bold text-spice-900">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
