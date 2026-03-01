import AdminLayoutShell from "@/components/admin/AdminLayoutShell";
import { requireAdminUser } from "@/lib/serverAuth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdminUser();

  return <AdminLayoutShell>{children}</AdminLayoutShell>;
}
