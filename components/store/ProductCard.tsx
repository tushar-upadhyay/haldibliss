"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addItem } = useCartStore();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border-2 border-haldi-200 hover:border-haldi-400 hover:shadow-lg hover:shadow-haldi-200/50 transition-all duration-300">

      {/* Product Visual */}
      <Link href={`/products/${product.slug}`}>
        <div
          className={cn(
            "relative flex items-center justify-center bg-gradient-to-br overflow-hidden",
            product.gradient,
            compact ? "h-36" : "h-48"
          )}
        >
          {/* Decorative circle */}
          <div className="absolute w-32 h-32 rounded-full bg-white/20 blur-2xl" />
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.imageUrl} alt={product.name} className="relative h-full w-full object-cover" />
          ) : (
            <div className="relative text-center px-4">
              <div className="text-4xl mb-1">🌿</div>
              <span className="text-xs font-semibold text-spice-800/70 uppercase tracking-widest">
                {product.category}
              </span>
            </div>
          )}

          {/* Discount badge */}
          {product.originalPrice && (
            <div className="absolute top-3 left-3">
              <Badge variant="spice">
                {getDiscountPercent(product.price, product.originalPrice)}% off
              </Badge>
            </div>
          )}

          {/* Bestseller */}
          {product.tags.includes("bestseller") && (
            <div className="absolute top-3 right-3">
              <Badge variant="gold">Bestseller</Badge>
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-heading font-bold text-spice-900 text-sm leading-tight mb-1 group-hover:text-haldi-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {!compact && (
          <p className="text-xs text-spice-500 mb-3 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="font-bold text-spice-900 text-sm">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-spice-400 line-through ml-1.5">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <p className="text-[10px] text-spice-400 mt-0.5">{product.unit}</p>
          </div>

          <button
            onClick={() => addItem(product)}
            className="flex items-center gap-1.5 bg-haldi-400 hover:bg-haldi-500 text-spice-900 text-xs font-bold px-3 py-2 rounded-full transition-all duration-200 active:scale-95 uppercase tracking-wide"
          >
            <ShoppingCart className="w-3 h-3" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
