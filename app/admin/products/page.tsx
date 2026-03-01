import { getAllProductsAdmin } from "@/lib/queries";
import AdminProductsClient from "@/components/admin/AdminProductsClient";

export default async function AdminProductsPage() {
  const products = await getAllProductsAdmin();
  return <AdminProductsClient initialProducts={products} />;
}
