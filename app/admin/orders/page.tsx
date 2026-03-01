import { getAllOrdersAdmin } from "@/lib/queries";
import AdminOrdersClient from "@/components/admin/AdminOrdersClient";

export default async function AdminOrdersPage() {
  const orders = await getAllOrdersAdmin();
  return <AdminOrdersClient initialOrders={orders} />;
}
