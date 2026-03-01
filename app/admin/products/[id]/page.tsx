import { getProductById } from "@/lib/queries";
import { notFound } from "next/navigation";
import EditProductClient from "@/components/admin/EditProductClient";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl text-spice-900 uppercase">Edit Product</h1>
        <p className="text-sm text-spice-500 mt-0.5">{product.name}</p>
      </div>
      <EditProductClient product={product} />
    </div>
  );
}
