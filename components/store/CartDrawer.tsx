"use client";

import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } =
    useCartStore();

  const total = totalPrice();
  const freeShipping = total >= 499;

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-spice-900/50 z-40 transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full sm:w-96 bg-cream z-50 flex flex-col shadow-2xl transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-spice-100">
          <h2 className="font-heading font-bold text-lg text-spice-900 uppercase tracking-wide">
            Your Cart
          </h2>
          <button onClick={closeCart} className="p-1.5 text-spice-600 hover:text-spice-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping bar */}
        {!freeShipping && items.length > 0 && (
          <div className="mx-4 mt-3 bg-haldi-100 rounded-xl p-3 text-xs text-spice-700">
            <span className="font-semibold">
              Add {formatPrice(499 - total)} more
            </span>{" "}
            for free delivery 🚚
          </div>
        )}
        {freeShipping && items.length > 0 && (
          <div className="mx-4 mt-3 bg-green-50 rounded-xl p-3 text-xs text-green-700 font-semibold">
            🎉 You&apos;ve unlocked free delivery!
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
              <ShoppingBag className="w-16 h-16 text-spice-200" />
              <div>
                <p className="font-heading font-bold text-spice-900 mb-1">Your cart is empty</p>
                <p className="text-sm text-spice-500">Fill it with golden goodness.</p>
              </div>
              <Link
                href="/products"
                onClick={closeCart}
                className="mt-2 bg-haldi-500 text-spice-900 px-6 py-3 rounded-full text-sm font-semibold hover:bg-haldi-600 transition-colors"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3 bg-white rounded-xl p-3 border border-spice-100">
                  {/* Product visual */}
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${product.gradient} shrink-0 overflow-hidden`}>
                    {product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-xl">🌿</div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-spice-900 text-sm leading-tight mb-0.5 line-clamp-1">
                      {product.name}
                    </p>
                    <p className="text-xs text-spice-400 mb-2">{product.unit}</p>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center gap-2 bg-cream rounded-full border border-spice-200 px-2 py-1">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-5 h-5 flex items-center justify-center text-spice-700 hover:text-spice-900"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-spice-900 w-4 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center text-spice-700 hover:text-spice-900"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-spice-900">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => removeItem(product.id)}
                    className="self-start p-1 text-spice-300 hover:text-red-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-spice-100 px-5 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-spice-600">Subtotal</span>
              <span className="font-bold text-spice-900">{formatPrice(total)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-spice-400">
              <span>Delivery</span>
              <span className={freeShipping ? "text-green-600 font-semibold" : ""}>
                {freeShipping ? "FREE" : formatPrice(60)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex items-center justify-center gap-2 w-full bg-spice-900 text-haldi-300 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-spice-800 transition-colors"
            >
              Checkout <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
