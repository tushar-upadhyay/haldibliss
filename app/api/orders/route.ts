import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getVerifiedFirebaseUserId } from "@/lib/firebaseAdmin";
import { Prisma } from "@prisma/client";

const toRs = (paise: number) => paise / 100;
const toPaise = (rs: number) => Math.round(rs * 100);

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
    address: {
      name: o.name,
      phone: o.phone,
      line1: o.line1,
      line2: o.line2,
      city: o.city,
      state: o.state,
      pincode: o.pincode,
    },
    paymentMethod: o.paymentMethod.toLowerCase(),
    paymentStatus: o.paymentStatus.toLowerCase(),
    paymentGateway: o.paymentGateway,
    paymentTxnId: o.paymentTxnId,
    paymentRefId: o.paymentRefId,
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

export async function GET(request: Request) {
  try {
    const userId = await getVerifiedFirebaseUserId(request);
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } });

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "true";
    const where = user.role === "ADMIN" && includeAll ? {} : { userId };

    const orders = await prisma.order.findMany({
      where,
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders.map(mapOrder));
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getVerifiedFirebaseUserId(request);
    const { items, address, deliveryFee } = await request.json();

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Order items are required." }, { status: 400 });
    }

    const orderItems = items.map((item: { productId: string; quantity: number; price: number }) => ({
      productId: item.productId,
      quantity: item.quantity,
      price: toPaise(item.price),
    }));

    const subtotalPaise = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFeePaise = toPaise(Number(deliveryFee) || 0);
    const totalPaise = subtotalPaise + deliveryFeePaise;

    const order = await prisma.order.create({
      data: {
        userId,
        subtotal: subtotalPaise,
        deliveryFee: deliveryFeePaise,
        total: totalPaise,
        paymentMethod: "COD",
        paymentStatus: "PENDING",
        items: {
          create: orderItems,
        },
        name: address.name,
        phone: address.phone,
        line1: address.line1,
        line2: address.line2 || null,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      },
      include: { items: { include: { product: true } } },
    });

    return NextResponse.json(mapOrder(order), { status: 201 });
  } catch (error) {
    console.error("Error placing order:", error);
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to place order." }, { status: 500 });
  }
}
