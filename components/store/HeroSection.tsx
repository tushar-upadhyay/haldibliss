import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/queries";
import ProductCard from "./ProductCard";

export default async function HeroSection() {
  const goldenCollection = await getFeaturedProducts();
  return (
    <section className="min-h-[calc(100vh-5rem)] flex flex-col lg:flex-row">

      {/* Left — Hero Visual + Text */}
      <div className="relative flex-1 flex flex-col justify-end bg-gradient-to-br from-spice-100 via-haldi-100 to-haldi-200 overflow-hidden min-h-[60vw] lg:min-h-0">

        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-haldi-300/30 blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-spice-200/40 blur-3xl translate-y-1/2 -translate-x-1/2" />

        {/* Floating elements */}
        <div className="absolute top-8 left-8 text-6xl opacity-20 rotate-12 select-none">🌿</div>
        <div className="absolute top-1/4 right-12 text-5xl opacity-15 -rotate-12 select-none">✨</div>
        <div className="absolute bottom-1/3 left-1/4 text-4xl opacity-20 select-none">🍯</div>

        {/* Large decorative circle — bowl of golden milk */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-haldi-300/50 to-haldi-500/30 blur-sm border-4 border-haldi-300/40 flex items-center justify-center">
          <div className="text-8xl md:text-9xl select-none">☕</div>
        </div>

        {/* Text overlay */}
        <div className="relative z-10 p-8 md:p-12 lg:p-16 pb-12 lg:pb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-spice-600 mb-3">
            100% Organic · Ayurvedic · Farm-to-Table
          </p>
          <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-spice-900 leading-[1.1] mb-4 uppercase">
            The Golden Path<br />to Wellness.
          </h1>
          <p className="text-sm md:text-base text-spice-600 mb-8 max-w-sm leading-relaxed">
            Discover the ancient secrets of Haldi, Shilajit &amp; Ayurvedic elixirs for daily bliss.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-3 bg-spice-900 text-haldi-300 px-8 py-4 text-sm font-bold tracking-[0.2em] uppercase hover:bg-spice-800 transition-colors duration-200 active:scale-95"
          >
            [ Find Your Glow Now <ArrowRight className="w-4 h-4" /> ]
          </Link>
        </div>
      </div>

      {/* Right — Golden Collection */}
      <div className="w-full lg:w-[420px] xl:w-[480px] bg-cream border-l border-haldi-200 flex flex-col">
        <div className="px-6 pt-6 pb-3 border-b border-haldi-100">
          <h2 className="font-heading font-bold text-xl text-spice-900 tracking-wide text-center uppercase">
            Our Golden Collection
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 gap-3">
            {goldenCollection.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
          <div className="mt-4 text-center">
            <Link
              href="/products"
              className="text-xs font-semibold tracking-widest uppercase text-haldi-600 hover:text-haldi-700 border-b border-haldi-400 pb-0.5 transition-colors"
            >
              View All Products →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
