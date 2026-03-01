"use client";

import { useRouter } from "next/navigation";
import ProductForm from "./ProductForm";
import { Product } from "@/types/product";

export default function EditProductClient({ product }: { product: Product }) {
  const router = useRouter();

  const handleSave = async (data: Partial<Product>) => {
    const res = await fetch(`/api/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) router.push("/admin/products");
    else alert("Failed to update product");
  };

  return <ProductForm product={product} onSave={handleSave} />;
}
