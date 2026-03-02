"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import Input from "@/components/ui/Input";
import { CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/firebase";

type Step = "address" | "review" | "success";
type PaymentMethod = "cod" | "payu";

const PAYU_ENABLED = process.env.NEXT_PUBLIC_ENABLE_PAYU_PAYMENT === "true";

const STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>("address");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [loading, setLoading] = useState(false);

  const subtotal = totalPrice();
  const deliveryFee = subtotal >= 499 ? 0 : 60;

  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    line1: "", line2: "", city: "", state: "", pincode: "",
  });

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const checkoutPayload = {
    deliveryFee,
    address: form,
    items: items.map(({ product, quantity }) => ({
      productId: product.id,
      quantity,
      price: product.price,
    })),
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const idToken = await auth.currentUser?.getIdToken(); // Retrieve Firebase ID token
      if (!idToken) throw new Error("User not authenticated");

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`, // Attach Bearer token
        },
        body: JSON.stringify(checkoutPayload),
      });

      if (!res.ok) throw new Error("Order failed");
      clearCart();
      setStep("success");
    } catch (error) {
      console.error("Failed to place order:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleStartPayU = async () => {
    setLoading(true);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) throw new Error("User not authenticated");

      const res = await fetch("/api/payments/payu/initiate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(checkoutPayload),
      });

      const body = (await res.json()) as {
        error?: string;
        actionUrl?: string;
        fields?: Record<string, string>;
      };

      if (!res.ok || !body.actionUrl || !body.fields) {
        throw new Error(body.error || "Unable to initiate online payment.");
      }

      const formEl = document.createElement("form");
      formEl.method = "POST";
      formEl.action = body.actionUrl;

      Object.entries(body.fields).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        formEl.appendChild(input);
      });

      document.body.appendChild(formEl);
      formEl.submit();
    } catch (error) {
      console.error("Failed to initiate PayU:", error);
      alert(error instanceof Error ? error.message : "Failed to start payment.");
      setLoading(false);
    }
  };

  const handleCheckoutAction = async () => {
    if (PAYU_ENABLED && paymentMethod === "payu") {
      await handleStartPayU();
      return;
    }
    await handlePlaceOrder();
  };

  // Add a global fetch interceptor to include the Firebase ID token in every request
  useEffect(() => {
    const originalFetch = window.fetch;

    window.fetch = async (input, init = {}) => {
      const idToken = await auth.currentUser?.getIdToken(); // Retrieve Firebase ID token
      if (idToken) {
        init.headers = {
          ...init.headers,
          Authorization: `Bearer ${idToken}`, // Attach Bearer token
        };
      }
      return originalFetch(input, init);
    };

    return () => {
      window.fetch = originalFetch; // Restore original fetch on cleanup
    };
  }, []);

  if (step === "success") {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-4 text-center gap-6">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        <div>
          <h1 className="font-heading font-black text-3xl text-spice-900 uppercase mb-2">
            Order Placed!
          </h1>
          <p className="text-spice-500 max-w-sm mx-auto text-sm leading-relaxed">
            Thank you for your order. We&apos;ll send you a confirmation and tracking details shortly.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/orders" className="bg-haldi-500 text-spice-900 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-haldi-600 transition-colors">
            Track Order
          </Link>
          <Link href="/products" className="border-2 border-spice-900 text-spice-900 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-spice-100 transition-colors">
            Shop More
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-spice-500 hover:text-spice-900 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>

        <h1 className="font-heading font-black text-3xl text-spice-900 uppercase mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-3 mb-8">
          {(["address", "review"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step === s ? "bg-spice-900 text-haldi-300" : step === "review" && s === "address" ? "bg-haldi-500 text-spice-900" : "bg-spice-200 text-spice-500"}`}>
                {step === "review" && s === "address" ? "✓" : i + 1}
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-spice-600 capitalize">{s}</span>
              {i === 0 && <div className="w-8 h-0.5 bg-spice-200" />}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {step === "address" && (
              <div className="bg-white rounded-2xl p-6 border-2 border-spice-100 space-y-4">
                <h2 className="font-heading font-bold text-lg text-spice-900 uppercase tracking-wide mb-2">
                  Delivery Address
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <Input label="Full Name" placeholder="Priya Sharma" value={form.name} onChange={set("name")} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <Input label="Phone Number" placeholder="9876543210" prefix="+91" value={form.phone} onChange={set("phone")} />
                  </div>
                  <div className="col-span-2">
                    <Input label="Email (optional)" placeholder="you@example.com" value={form.email} onChange={set("email")} />
                  </div>
                  <div className="col-span-2">
                    <Input label="Address Line 1" placeholder="Flat / Building / Street" value={form.line1} onChange={set("line1")} />
                  </div>
                  <div className="col-span-2">
                    <Input label="Address Line 2 (optional)" placeholder="Area / Landmark" value={form.line2} onChange={set("line2")} />
                  </div>
                  <div>
                    <Input label="City" placeholder="Bengaluru" value={form.city} onChange={set("city")} />
                  </div>
                  <div>
                    <Input label="Pincode" placeholder="560001" value={form.pincode} onChange={set("pincode")} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-spice-800 mb-1.5 tracking-wide">State</label>
                    <select value={form.state} onChange={set("state")} className="w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3.5 text-sm text-spice-900 focus:outline-none focus:border-haldi-500 transition-colors">
                      <option value="">Select State</option>
                      {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <button
                  onClick={() => setStep("review")}
                  disabled={!form.name || !form.phone || !form.line1 || !form.city || !form.state || !form.pincode}
                  className="w-full mt-2 bg-spice-900 text-haldi-300 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-spice-800 transition-colors disabled:opacity-40"
                >
                  Continue to Review
                </button>
              </div>
            )}

            {step === "review" && (
              <div className="space-y-4">
                {/* Delivery address */}
                <div className="bg-white rounded-2xl p-6 border-2 border-spice-100">
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="font-heading font-bold text-spice-900 uppercase tracking-wide">Delivery Address</h2>
                    <button onClick={() => setStep("address")} className="text-xs text-haldi-600 font-semibold hover:text-haldi-700">Edit</button>
                  </div>
                  <p className="text-sm text-spice-700 font-semibold">{form.name}</p>
                  <p className="text-sm text-spice-600">{form.line1}{form.line2 ? `, ${form.line2}` : ""}</p>
                  <p className="text-sm text-spice-600">{form.city}, {form.state} — {form.pincode}</p>
                  <p className="text-sm text-spice-500 mt-1">+91 {form.phone}</p>
                </div>

                {/* Payment */}
                <div className="bg-white rounded-2xl p-6 border-2 border-spice-100">
                  <h2 className="font-heading font-bold text-spice-900 uppercase tracking-wide mb-4">Payment</h2>
                  <div className="space-y-3">
                    {PAYU_ENABLED && (
                      <button
                        onClick={() => setPaymentMethod("payu")}
                        className={`w-full text-left flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                          paymentMethod === "payu"
                            ? "bg-haldi-50 border-haldi-400"
                            : "bg-white border-spice-200 hover:border-haldi-300"
                        }`}
                      >
                        <div className="w-4 h-4 rounded-full border-2 border-haldi-500 flex items-center justify-center">
                          {paymentMethod === "payu" && <div className="w-2 h-2 rounded-full bg-haldi-500" />}
                        </div>
                        <span className="text-sm font-semibold text-spice-900">Pay Online (PayU)</span>
                        <span className="ml-auto text-xs text-spice-500 bg-white px-2 py-1 rounded-full">Test Mode</span>
                      </button>
                    )}

                    <button
                      onClick={() => setPaymentMethod("cod")}
                      className={`w-full text-left flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                        paymentMethod === "cod"
                          ? "bg-haldi-50 border-haldi-400"
                          : "bg-white border-spice-200 hover:border-haldi-300"
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full border-2 border-haldi-500 flex items-center justify-center">
                        {paymentMethod === "cod" && <div className="w-2 h-2 rounded-full bg-haldi-500" />}
                      </div>
                      <span className="text-sm font-semibold text-spice-900">Cash on Delivery</span>
                      <span className="ml-auto text-xs text-spice-500 bg-white px-2 py-1 rounded-full">Available</span>
                    </button>
                  </div>
                  {!PAYU_ENABLED && (
                    <p className="text-xs text-spice-400 mt-3">
                      Online payment is currently disabled. Enable
                      <span className="font-semibold"> NEXT_PUBLIC_ENABLE_PAYU_PAYMENT=true </span>
                      to activate PayU.
                    </p>
                  )}
                </div>

                <button
                  onClick={handleCheckoutAction}
                  disabled={loading}
                  className="w-full bg-haldi-500 text-spice-900 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-haldi-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-spice-900 border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : PAYU_ENABLED && paymentMethod === "payu" ? "Proceed to Pay" : "Place Order"}
                </button>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div>
            <div className="bg-white rounded-2xl border-2 border-haldi-200 p-5 sticky top-24">
              <h3 className="font-heading font-bold text-spice-900 uppercase tracking-wide mb-4 text-sm">
                Order ({items.reduce((s, i) => s + i.quantity, 0)} items)
              </h3>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3 text-sm">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${product.gradient} shrink-0 overflow-hidden`}>
                      {product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-base">🌿</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-spice-900 text-xs line-clamp-1">{product.name}</p>
                      <p className="text-spice-400 text-xs">Qty: {quantity}</p>
                    </div>
                    <span className="font-bold text-spice-900 text-xs shrink-0">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-spice-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-spice-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-spice-600">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? "text-green-600 font-semibold" : ""}>{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</span>
                </div>
                <div className="flex justify-between font-bold text-spice-900 text-base pt-2 border-t border-spice-100">
                  <span>Total</span>
                  <span>{formatPrice(subtotal + deliveryFee)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
