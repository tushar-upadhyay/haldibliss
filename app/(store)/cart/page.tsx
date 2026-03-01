"use client";

import Link from "next/link";
import { Minus, Plus, X, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();
  const total = totalPrice();
  const deliveryFee = total >= 499 ? 0 : 60;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center gap-6 px-4 text-center">
        <ShoppingBag className="w-24 h-24 text-spice-200" />
        <div>
          <h1 className="font-heading font-black text-3xl text-spice-900 uppercase mb-2">
            Your Cart is Empty
          </h1>
          <p className="text-spice-500 text-sm">
            Add some golden goodness to your life.
          </p>
        </div>
        <Link
          href="/products"
          className="bg-spice-900 text-haldi-300 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-spice-800 transition-colors"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-spice-500 hover:text-spice-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>

        <h1 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase mb-8">
          Your Cart ({items.reduce((s, i) => s + i.quantity, 0)} items)
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Items */}
          <div className="md:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-4 bg-white rounded-2xl p-4 border-2 border-spice-100"
              >
                <div className={`w-24 h-24 rounded-xl bg-gradient-to-br ${product.gradient} shrink-0 overflow-hidden`}>
                  {product.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-3xl">🌿</div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading font-bold text-spice-900 leading-tight">
                        {product.name}
                      </h3>
                      <p className="text-xs text-spice-400 mt-0.5">{product.unit}</p>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="p-1 text-spice-300 hover:text-red-400 shrink-0 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3 bg-cream rounded-full border-2 border-spice-200 px-3 py-1.5">
                      <button onClick={() => updateQuantity(product.id, quantity - 1)}>
                        <Minus className="w-3.5 h-3.5 text-spice-700" />
                      </button>
                      <span className="text-sm font-bold text-spice-900 w-5 text-center">
                        {quantity}
                      </span>
                      <button onClick={() => updateQuantity(product.id, quantity + 1)}>
                        <Plus className="w-3.5 h-3.5 text-spice-700" />
                      </button>
                    </div>
                    <span className="font-bold text-spice-900">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-xs text-spice-400 hover:text-red-400 transition-colors mt-2"
            >
              Clear cart
            </button>
          </div>

          {/* Summary */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl border-2 border-haldi-200 p-6 sticky top-24">
              <h2 className="font-heading font-bold text-lg text-spice-900 uppercase tracking-wide mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between text-spice-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-spice-900">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-spice-600">
                  <span>Delivery</span>
                  <span className={`font-semibold ${deliveryFee === 0 ? "text-green-600" : "text-spice-900"}`}>
                    {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="border-t border-spice-100 pt-3 flex justify-between font-bold text-spice-900">
                  <span>Total</span>
                  <span className="text-lg">{formatPrice(total + deliveryFee)}</span>
                </div>
              </div>

              {deliveryFee > 0 && (
                <div className="bg-haldi-50 rounded-xl p-3 text-xs text-spice-700 mb-5">
                  Add <span className="font-bold">{formatPrice(499 - total)}</span> more for free delivery 🚚
                </div>
              )}

              <Link
                href="/checkout"
                className="flex items-center justify-center gap-2 w-full bg-spice-900 text-haldi-300 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-spice-800 transition-colors"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
