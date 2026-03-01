import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProducts } from "@/lib/queries";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {
  const all = await getProducts();
  const featured = all.slice(0, 4);

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-haldi-600 mb-2">
            Handpicked for you
          </p>
          <h2 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase">
            Best Sellers
          </h2>
        </div>
        <Link
          href="/products"
          className="hidden md:flex items-center gap-2 text-sm font-semibold text-spice-700 hover:text-haldi-600 transition-colors"
        >
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 text-center md:hidden">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-spice-700 border-b border-haldi-400 pb-0.5"
        >
          View All Products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
