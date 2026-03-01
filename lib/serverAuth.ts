import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { verifyFirebaseIdToken } from "@/lib/firebaseAdmin";

export async function requireAdminUser() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("haldi_session")?.value;

  if (!sessionToken) {
    redirect("/login?redirect=/admin");
  }

  try {
    const decoded = await verifyFirebaseIdToken(sessionToken);
    const user = await prisma.user.findUnique({
      where: { id: decoded.uid },
      select: { role: true },
    });

    if (user?.role !== "ADMIN") {
      redirect("/");
    }

    return decoded.uid;
  } catch {
    redirect("/login?redirect=/admin");
  }
}
