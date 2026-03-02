import Link from "next/link";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { getProducts } from "@/lib/queries";
import ProductCard from "./ProductCard";

export default async function HeroSection() {
  const goldenCollection = (await getProducts()).slice(0, 10);
  return (
    <section className="flex flex-col">

      {/* Left — Hero Visual + Text */}
      <div className="relative flex flex-col justify-center bg-gradient-to-br from-spice-100 via-haldi-100 to-haldi-200 overflow-hidden min-h-[calc(100vh-5rem)]">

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

        {/* Centered content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-8">
          <div className="bg-cream/70 backdrop-blur-sm border-2 border-haldi-200 rounded-3xl p-8 md:p-10 lg:p-12 text-center shadow-xl shadow-haldi-300/20">
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-spice-700 mb-4">
              100% Organic · Ayurvedic · Farm-to-Table
            </p>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-spice-900 leading-[1.05] mb-4 uppercase">
              The Golden Path<br />to Wellness.
            </h1>
            <p className="text-sm md:text-base text-spice-700 mb-8 max-w-2xl mx-auto leading-relaxed">
              Discover the ancient secrets of Haldi, Shilajit &amp; Ayurvedic elixirs for daily bliss.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-3 bg-spice-900 text-haldi-300 px-8 py-4 text-sm font-bold tracking-[0.2em] uppercase hover:bg-spice-800 transition-colors duration-200 active:scale-95"
            >
              [ Find Your Glow Now <ArrowRight className="w-4 h-4" /> ]
            </Link>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs uppercase tracking-widest">
              <div className="rounded-xl bg-white/70 border border-haldi-200 px-4 py-3 text-spice-700 font-semibold">
                Small Farm Sourced
              </div>
              <div className="rounded-xl bg-white/70 border border-haldi-200 px-4 py-3 text-spice-700 font-semibold">
                Lab-Tested Purity
              </div>
              <div className="rounded-xl bg-white/70 border border-haldi-200 px-4 py-3 text-spice-700 font-semibold">
                Daily Ritual Friendly
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Below Hero */}
      <div className="w-full bg-cream border-t border-haldi-200 flex flex-col">
        <div className="px-6 pt-6 pb-3 border-b border-haldi-100 max-w-7xl mx-auto w-full">
          <h2 className="font-heading font-bold text-xl text-spice-900 tracking-wide text-center uppercase">
            Our Golden Collection
          </h2>
        </div>
        <div className="p-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center justify-end mb-2 text-[10px] md:text-xs font-semibold uppercase tracking-widest text-spice-500">
            <span className="inline-flex items-center gap-1.5">
              <MoveHorizontal className="w-3.5 h-3.5" />
              Swipe to explore
            </span>
          </div>
          <div className="relative">
            <div className="flex gap-3 md:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {goldenCollection.map((product) => (
              <div key={product.id} className="snap-start shrink-0 w-[62%] sm:w-[40%] md:w-[26%] lg:w-[21%]">
                <ProductCard product={product} compact />
              </div>
            ))}
            </div>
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
