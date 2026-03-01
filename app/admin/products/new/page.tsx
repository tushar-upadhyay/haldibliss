"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { Product } from "@/types/product";

export default function NewProductPage() {
  const router = useRouter();

  const handleSave = async (data: Partial<Product>) => {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) router.push("/admin/products");
    else alert("Failed to create product");
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl text-spice-900 uppercase">Add New Product</h1>
        <p className="text-sm text-spice-500 mt-0.5">Fill in the details to add a product to your store</p>
      </div>
      <ProductForm onSave={handleSave} />
    </div>
  );
}
