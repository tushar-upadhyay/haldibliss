"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Priya S.",
    city: "Bengaluru",
    text: "The Turmeric Latte Mix changed my mornings. I sleep better, feel lighter, and my skin is glowing. 10/10!",
    product: "Turmeric Latte Mix",
    rating: 5,
  },
  {
    name: "Arjun M.",
    city: "New Delhi",
    text: "Pure Himalayan Shilajit is the real deal. Energy levels through the roof and focus is razor sharp after 3 weeks.",
    product: "Pure Himalayan Shilajit",
    rating: 5,
  },
  {
    name: "Meera N.",
    city: "Pune",
    text: "Finally a brand that takes Ayurveda seriously. The Haldi Achar reminds me of my grandmother's recipe. So authentic!",
    product: "Haldi Achar",
    rating: 5,
  },
  {
    name: "Karan T.",
    city: "Mumbai",
    text: "Clean ingredients and excellent quality. I started with one product and now my whole family uses HaldiBliss.",
    product: "Raw Haldi Honey",
    rating: 5,
  },
  {
    name: "Asha R.",
    city: "Hyderabad",
    text: "The blends feel premium and balanced. I can genuinely feel the difference in energy and digestion.",
    product: "Tulsi Haldi Herbal Tea",
    rating: 5,
  },
];

export default function Testimonials() {
  const railRef = useRef<HTMLDivElement>(null);

  const slide = (direction: "left" | "right") => {
    if (!railRef.current) return;
    const amount = Math.round(railRef.current.clientWidth * 0.9);
    railRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-16 md:py-24 bg-haldi-50 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-haldi-700 mb-2">
            Real people, real results
          </p>
          <h2 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase">
            Golden Reviews
          </h2>
        </div>

        <div className="flex justify-end gap-2 mb-4">
          <button
            onClick={() => slide("left")}
            className="w-10 h-10 rounded-full border-2 border-haldi-300 text-spice-800 hover:bg-haldi-100 transition-colors flex items-center justify-center"
            aria-label="Previous reviews"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => slide("right")}
            className="w-10 h-10 rounded-full border-2 border-haldi-300 text-spice-800 hover:bg-haldi-100 transition-colors flex items-center justify-center"
            aria-label="Next reviews"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div
          ref={railRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="snap-start shrink-0 w-[88%] md:w-[48%] lg:w-[32%] bg-white rounded-2xl p-6 border-2 border-haldi-200 hover:border-haldi-400 transition-colors duration-200"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-haldi-500 text-lg">★</span>
                ))}
              </div>
              <p className="text-sm text-spice-700 leading-relaxed mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-spice-900 text-sm">{t.name}</p>
                  <p className="text-xs text-spice-400">{t.city}</p>
                </div>
                <span className="text-xs font-semibold text-haldi-600 bg-haldi-100 px-3 py-1 rounded-full">
                  {t.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
