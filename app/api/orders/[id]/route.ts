import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { OrderStatus } from "@prisma/client";
import { getVerifiedFirebaseUserId } from "@/lib/firebaseAdmin";
import { Prisma } from "@prisma/client";

const toRs = (paise: number) => paise / 100;

type DbOrder = Prisma.OrderGetPayload<{
  include: { items: { include: { product: true } } };
}>;

function mapOrder(o: DbOrder) {
  return {
    id: o.id,
    userId: o.userId,
    status: o.status.toLowerCase(),
    subtotal: toRs(o.subtotal),
    deliveryFee: toRs(o.deliveryFee),
    total: toRs(o.total),
    paymentMethod: o.paymentMethod.toLowerCase(),
    paymentStatus: o.paymentStatus.toLowerCase(),
    paymentGateway: o.paymentGateway,
    paymentTxnId: o.paymentTxnId,
    paymentRefId: o.paymentRefId,
    address: {
      name: o.name,
      phone: o.phone,
      line1: o.line1,
      line2: o.line2,
      city: o.city,
      state: o.state,
      pincode: o.pincode,
    },
    items: o.items.map((i) => ({
      productId: i.productId,
      productName: i.product.name,
      productImageUrl: i.product.imageUrl || null,
      productGradient: i.product.gradient,
      quantity: i.quantity,
      price: toRs(i.price),
      unit: i.product.unit,
    })),
    createdAt: o.createdAt.toISOString(),
    updatedAt: o.updatedAt.toISOString(),
  };
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const userId = await getVerifiedFirebaseUserId(request);
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const order = await prisma.order.findUnique({
      where: { id },
      include: { items: { include: { product: true } } },
    });

    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const isAdmin = user.role === "ADMIN";
    if (!isAdmin && order.userId !== userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json(mapOrder(order));
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const userId = await getVerifiedFirebaseUserId(request);
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });

    if (user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;
    const { status } = await request.json();

    const order = await prisma.order.update({
      where: { id },
      data: { status: status.toUpperCase() as OrderStatus },
    });

    return NextResponse.json({ id: order.id, status: order.status.toLowerCase() });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
