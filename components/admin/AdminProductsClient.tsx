"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import Link from "next/link";
import Badge from "@/components/ui/Badge";

export default function AdminProductsClient({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    setDeleting(true);
    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setDeleteId(null);
    } catch {
      alert("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-black text-2xl text-spice-900 uppercase">Products</h1>
          <p className="text-sm text-spice-500 mt-0.5">{products.length} products total</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 bg-haldi-500 text-spice-900 px-5 py-2.5 rounded-full font-bold text-sm hover:bg-haldi-600 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-spice-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-spice-200 rounded-full text-sm text-spice-900 placeholder:text-spice-300 focus:outline-none focus:border-haldi-500 transition-colors max-w-md"
        />
      </div>

      <div className="bg-white rounded-2xl border-2 border-spice-100 overflow-hidden">
        {/* Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-spice-100 bg-spice-50">
                {["Product", "Category", "Price", "Stock", "Status", ""].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-widest text-spice-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-spice-50">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-spice-50/50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.gradient} shrink-0 overflow-hidden`}>
                        {p.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-lg">🌿</div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-spice-900 text-sm">{p.name}</p>
                        <p className="text-xs text-spice-400">{p.unit}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-spice-600">{p.category}</td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-spice-900 text-sm">{formatPrice(p.price)}</p>
                    {p.originalPrice && (
                      <p className="text-xs text-spice-400 line-through">{formatPrice(p.originalPrice)}</p>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-sm font-bold ${p.stock < 30 ? "text-red-500" : "text-green-600"}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {p.featured ? <Badge variant="gold">Featured</Badge> : <Badge variant="spice">Standard</Badge>}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <Link href={`/admin/products/${p.id}`} className="p-2 text-spice-500 hover:text-haldi-600 hover:bg-haldi-50 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button onClick={() => setDeleteId(p.id)} className="p-2 text-spice-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile */}
        <div className="md:hidden divide-y divide-spice-100">
          {filtered.map((p) => (
            <div key={p.id} className="p-4 flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.gradient} shrink-0 overflow-hidden`}>
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-xl">🌿</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-spice-900 text-sm line-clamp-1">{p.name}</p>
                <p className="text-xs text-spice-500">{p.category} · {p.unit} · Stock: {p.stock}</p>
                <p className="text-sm font-bold text-spice-900 mt-0.5">{formatPrice(p.price)}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Link href={`/admin/products/${p.id}`} className="p-2 text-spice-500 hover:text-haldi-600 rounded-lg">
                  <Pencil className="w-4 h-4" />
                </Link>
                <button onClick={() => setDeleteId(p.id)} className="p-2 text-spice-500 hover:text-red-500 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-spice-400">
            <p className="font-semibold mb-1">No products found</p>
          </div>
        )}
      </div>

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-spice-900/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="font-heading font-black text-xl text-spice-900 mb-2">Delete Product?</h3>
            <p className="text-sm text-spice-500 mb-6">This will hide the product from the store.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 border-2 border-spice-200 text-spice-700 py-3 rounded-full font-bold text-sm hover:bg-spice-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                disabled={deleting}
                className="flex-1 bg-red-500 text-white py-3 rounded-full font-bold text-sm hover:bg-red-600 transition-colors disabled:opacity-60"
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
