"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, ArrowLeft, CheckCircle } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import ProductCard from "./ProductCard";

interface Props {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product, related }: Props) {
  const { addItem } = useCartStore();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-spice-500 hover:text-spice-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
          {/* Visual */}
          <div
            className={`relative rounded-3xl overflow-hidden h-72 md:h-[480px] bg-gradient-to-br ${product.gradient} flex items-center justify-center`}
          >
            <div className="absolute w-64 h-64 rounded-full bg-white/20 blur-3xl" />
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.imageUrl} alt={product.name} className="relative h-full w-full object-cover" />
            ) : (
              <div className="relative text-center">
                <div className="text-9xl mb-4 select-none">☕</div>
                <span className="text-sm font-bold tracking-widest uppercase text-spice-700/60">
                  {product.category}
                </span>
              </div>
            )}
            {product.tags.includes("bestseller") && (
              <div className="absolute top-4 left-4">
                <Badge variant="gold">Bestseller</Badge>
              </div>
            )}
            {product.originalPrice && (
              <div className="absolute top-4 right-4">
                <Badge variant="spice">
                  {getDiscountPercent(product.price, product.originalPrice)}% off
                </Badge>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex gap-2 flex-wrap mb-3">
              {product.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold uppercase tracking-wider text-haldi-600 bg-haldi-100 px-2.5 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-heading font-black text-3xl md:text-4xl text-spice-900 leading-tight mb-2 uppercase">
              {product.name}
            </h1>

            <p className="text-sm text-spice-500 mb-6 leading-relaxed">
              {product.longDescription || product.description}
            </p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-bold text-3xl text-spice-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-spice-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="text-sm text-spice-400">{product.unit}</span>
            </div>

            {product.benefits && product.benefits.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-spice-600 mb-3">
                  Key Benefits
                </h3>
                <ul className="grid grid-cols-2 gap-2">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-spice-700">
                      <CheckCircle className="w-4 h-4 text-haldi-500 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.ingredients && (
              <div className="mb-8 p-4 bg-haldi-50 rounded-xl border border-haldi-200">
                <h3 className="text-xs font-bold uppercase tracking-widest text-spice-600 mb-1">
                  Ingredients
                </h3>
                <p className="text-sm text-spice-700 leading-relaxed">{product.ingredients}</p>
              </div>
            )}

            <p className="text-xs text-spice-400 mb-4">
              {product.stock > 20
                ? "✅ In stock"
                : product.stock > 0
                ? `⚠️ Only ${product.stock} left`
                : "❌ Out of stock"}
            </p>

            <button
              onClick={handleAdd}
              disabled={product.stock === 0}
              className={`flex items-center justify-center gap-3 w-full py-4 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-200 active:scale-95 ${
                added
                  ? "bg-green-500 text-white"
                  : "bg-spice-900 text-haldi-300 hover:bg-spice-800"
              }`}
            >
              {added ? (
                <><CheckCircle className="w-5 h-5" /> Added to Cart!</>
              ) : (
                <><ShoppingCart className="w-5 h-5" /> Add to Cart</>
              )}
            </button>
          </div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="font-heading font-black text-2xl text-spice-900 uppercase mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
