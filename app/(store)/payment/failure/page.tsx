import Link from "next/link";
import { XCircle } from "lucide-react";

export default async function PaymentFailurePage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string; reason?: string }>;
}) {
  const { orderId, reason } = await searchParams;

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border-2 border-spice-100 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-red-100 flex items-center justify-center mb-4">
          <XCircle className="w-8 h-8 text-red-600" />
        </div>
        <h1 className="font-heading font-black text-2xl text-spice-900 uppercase mb-2">
          Payment Failed
        </h1>
        <p className="text-sm text-spice-600 mb-6">
          We couldn&apos;t complete your payment. You can retry checkout or choose Cash on Delivery.
        </p>
        {orderId && (
          <p className="text-xs text-spice-500 mb-2">Order ID: {orderId}</p>
        )}
        {reason && (
          <p className="text-xs text-red-500 mb-4">Reason: {reason}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/checkout"
            className="bg-spice-900 text-haldi-300 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-spice-800 transition-colors"
          >
            Retry Checkout
          </Link>
          <Link
            href="/cart"
            className="border-2 border-spice-900 text-spice-900 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-spice-100 transition-colors"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
