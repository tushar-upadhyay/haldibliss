import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { ClearCartOnMount } from "@/components/store/ClearCartOnMount";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <ClearCartOnMount />
      <div className="max-w-md w-full bg-white border-2 border-spice-100 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h1 className="font-heading font-black text-2xl text-spice-900 uppercase mb-2">
          Payment Successful
        </h1>
        <p className="text-sm text-spice-600 mb-6">
          Your payment was received. You can track the order from your orders page.
        </p>
        {orderId && (
          <p className="text-xs text-spice-500 mb-4">Order ID: {orderId}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={orderId ? `/orders/${orderId}` : "/orders"}
            className="bg-haldi-500 text-spice-900 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-haldi-600 transition-colors"
          >
            {orderId ? "View Order" : "Track Order"}
          </Link>
          <Link
            href="/"
            className="border-2 border-spice-900 text-spice-900 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-spice-100 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
