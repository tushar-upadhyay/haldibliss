"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import { Search, SlidersHorizontal } from "lucide-react";

const CATEGORIES = ["All", "Drinks", "Supplements", "Teas", "Foods"];
const SORT_OPTIONS = [
  { label: "Popular", value: "popular" },
  { label: "Price: Low to High", value: "asc" },
  { label: "Price: High to Low", value: "desc" },
];

export default function ProductsClient({ products }: { products: Product[] }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [search, setSearch] = useState("");

  const filtered = products
    .filter((p) => (category === "All" ? true : p.category === category))
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "asc") return a.price - b.price;
      if (sort === "desc") return b.price - a.price;
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-spice-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-spice-200 rounded-full text-sm text-spice-900 placeholder:text-spice-300 focus:outline-none focus:border-haldi-500 transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-spice-500 shrink-0" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-white border-2 border-spice-200 rounded-full px-4 py-3 text-sm text-spice-900 focus:outline-none focus:border-haldi-500 transition-colors cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 ${
              category === cat
                ? "bg-spice-900 text-haldi-300"
                : "bg-white border-2 border-spice-200 text-spice-700 hover:border-haldi-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-spice-500">
          <p className="text-lg font-heading font-bold mb-2">No products found</p>
          <p className="text-sm">Try a different search or category</p>
        </div>
      ) : (
        <>
          <p className="text-xs text-spice-400 mb-4 font-medium">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
