"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types/product";
import Input from "@/components/ui/Input";
import { slugify } from "@/lib/utils";
import { Save, ArrowLeft } from "lucide-react";

const CATEGORIES = ["Drinks", "Supplements", "Teas", "Foods"];
const GRADIENT_OPTIONS = [
  { label: "Turmeric Gold", value: "from-haldi-200 to-haldi-500" },
  { label: "Warm Amber", value: "from-amber-100 to-amber-300" },
  { label: "Stone Grey", value: "from-stone-200 to-stone-500" },
  { label: "Forest Green", value: "from-green-100 to-emerald-300" },
  { label: "Spice Orange", value: "from-orange-100 to-orange-400" },
  { label: "Mellow Yellow", value: "from-yellow-100 to-haldi-400" },
];

interface ProductFormProps {
  product?: Product;
  onSave: (data: Partial<Product>) => void;
}

export default function ProductForm({ product, onSave }: ProductFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: product?.name || "",
    slug: product?.slug || "",
    imageUrl: product?.imageUrl || "",
    description: product?.description || "",
    longDescription: product?.longDescription || "",
    price: product?.price?.toString() || "",
    originalPrice: product?.originalPrice?.toString() || "",
    category: product?.category || "Drinks",
    unit: product?.unit || "",
    stock: product?.stock?.toString() || "",
    gradient: product?.gradient || "from-haldi-200 to-haldi-500",
    tags: product?.tags?.join(", ") || "",
    ingredients: product?.ingredients || "",
    featured: product?.featured || false,
  });

  const set = (key: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const val = e.target.value;
      setForm((f) => ({
        ...f,
        [key]: val,
        ...(key === "name" && !product ? { slug: slugify(val) } : {}),
      }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    onSave({
      ...form,
      price: Number(form.price),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
      stock: Number(form.stock),
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-spice-500 hover:text-spice-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-haldi-500 text-spice-900 px-6 py-3 rounded-full font-bold text-sm hover:bg-haldi-600 transition-colors disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Product"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border-2 border-spice-100 space-y-4">
            <h3 className="font-bold text-spice-900 text-sm uppercase tracking-widest">Basic Info</h3>
            <Input label="Product Name *" placeholder="e.g. Turmeric Latte Mix" value={form.name} onChange={set("name")} required />
            <Input label="Slug" placeholder="auto-generated" value={form.slug} onChange={set("slug")} />
            <Input
              label="Image URL"
              placeholder="https://.../product.jpg"
              value={form.imageUrl}
              onChange={set("imageUrl")}
            />
            <div>
              <label className="block text-sm font-medium text-spice-800 mb-1.5">Short Description *</label>
              <textarea
                value={form.description}
                onChange={set("description")}
                required
                rows={2}
                placeholder="One-line product description"
                className="w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3 text-sm text-spice-900 placeholder:text-spice-300 focus:outline-none focus:border-haldi-500 transition-colors resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-spice-800 mb-1.5">Full Description</label>
              <textarea
                value={form.longDescription}
                onChange={set("longDescription")}
                rows={4}
                placeholder="Detailed product story and description"
                className="w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3 text-sm text-spice-900 placeholder:text-spice-300 focus:outline-none focus:border-haldi-500 transition-colors resize-none"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border-2 border-spice-100 space-y-4">
            <h3 className="font-bold text-spice-900 text-sm uppercase tracking-widest">Ingredients</h3>
            <div>
              <label className="block text-sm font-medium text-spice-800 mb-1.5">Ingredients List</label>
              <textarea
                value={form.ingredients}
                onChange={set("ingredients")}
                rows={2}
                placeholder="Turmeric, Black Pepper, Ashwagandha..."
                className="w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3 text-sm text-spice-900 placeholder:text-spice-300 focus:outline-none focus:border-haldi-500 transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border-2 border-spice-100 space-y-4">
            <h3 className="font-bold text-spice-900 text-sm uppercase tracking-widest">Pricing & Stock</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Selling Price (₹) *" type="number" placeholder="480" value={form.price} onChange={set("price")} required />
              <Input label="MRP / Original (₹)" type="number" placeholder="560" value={form.originalPrice} onChange={set("originalPrice")} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Stock Qty *" type="number" placeholder="100" value={form.stock} onChange={set("stock")} required />
              <Input label="Unit" placeholder="200g, 100ml..." value={form.unit} onChange={set("unit")} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border-2 border-spice-100 space-y-4">
            <h3 className="font-bold text-spice-900 text-sm uppercase tracking-widest">Categorisation</h3>
            <div>
              <label className="block text-sm font-medium text-spice-800 mb-1.5">Category *</label>
              <select value={form.category} onChange={set("category")} className="w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3 text-sm text-spice-900 focus:outline-none focus:border-haldi-500 transition-colors">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <Input label="Tags (comma separated)" placeholder="bestseller, immunity, sleep" value={form.tags} onChange={set("tags")} />
            <div>
              <label className="block text-sm font-medium text-spice-800 mb-1.5">Card Gradient</label>
              <select value={form.gradient} onChange={set("gradient")} className="w-full bg-white border-2 border-spice-200 rounded-xl px-4 py-3 text-sm text-spice-900 focus:outline-none focus:border-haldi-500 transition-colors">
                {GRADIENT_OPTIONS.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
              </select>
            </div>
            {/* Preview */}
            <div className={`h-20 rounded-xl bg-gradient-to-br ${form.gradient} overflow-hidden flex items-center justify-center text-2xl`}>
              {form.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.imageUrl} alt="Preview" className="h-full w-full object-cover" />
              ) : (
                "🌿"
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border-2 border-spice-100">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                className="w-5 h-5 rounded border-spice-300 accent-haldi-500"
              />
              <div>
                <p className="text-sm font-semibold text-spice-900">Featured Product</p>
                <p className="text-xs text-spice-400">Show in homepage Golden Collection</p>
              </div>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
