import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { prisma } from "@/lib/db";
import { getVerifiedFirebaseUserId } from "@/lib/firebaseAdmin";

const toPaise = (rs: number) => Math.round(rs * 100);

type InitiateItem = {
  productId: string;
  quantity: number;
  price: number; // rupees
};

type InitiateBody = {
  items: InitiateItem[];
  deliveryFee?: number; // rupees
  address: {
    name: string;
    phone: string;
    email?: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
};

function sha512(value: string) {
  return createHash("sha512").update(value).digest("hex");
}

function isPayuEnabled() {
  return (
    process.env.ENABLE_PAYU_PAYMENT === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_PAYU_PAYMENT === "true"
  );
}

function resolveBaseUrl(request: Request) {
  const url = new URL(request.url);
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const forwardedHost = request.headers.get("x-forwarded-host");
  if (forwardedProto && forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  const origin = request.headers.get("origin");
  return origin || url.origin;
}

export async function POST(request: Request) {
  try {
    if (!isPayuEnabled()) {
      return NextResponse.json(
        { error: "Online payments are currently disabled." },
        { status: 403 }
      );
    }

    const userId = await getVerifiedFirebaseUserId(request);
    const body = (await request.json()) as InitiateBody;

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Order items are required." }, { status: 400 });
    }

    const orderItems = body.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      price: toPaise(item.price),
    }));

    const subtotalPaise = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFeePaise = toPaise(Number(body.deliveryFee) || 0);
    const totalPaise = subtotalPaise + deliveryFeePaise;

    if (totalPaise <= 0) {
      return NextResponse.json({ error: "Invalid order amount." }, { status: 400 });
    }

    const key = process.env.PAYU_KEY;
    const salt = process.env.PAYU_SALT;
    const env = process.env.PAYU_ENV === "live" ? "live" : "test";
    if (!key || !salt) {
      return NextResponse.json(
        { error: "PayU is not configured. Missing PAYU_KEY or PAYU_SALT." },
        { status: 503 }
      );
    }

    const order = await prisma.order.create({
      data: {
        userId,
        subtotal: subtotalPaise,
        deliveryFee: deliveryFeePaise,
        total: totalPaise,
        paymentMethod: "PAYU",
        paymentStatus: "PENDING",
        paymentGateway: "PAYU",
        paymentTxnId: null,
        paymentRefId: null,
        items: { create: orderItems },
        name: body.address.name,
        phone: body.address.phone,
        line1: body.address.line1,
        line2: body.address.line2 || null,
        city: body.address.city,
        state: body.address.state,
        pincode: body.address.pincode,
      },
      select: { id: true, total: true, name: true, phone: true },
    });

    const txnid = order.id;
    const amount = (order.total / 100).toFixed(2);
    const firstname = order.name.trim().split(/\s+/)[0] || "Customer";
    const email = body.address.email?.trim() || "support@haldibliss.com";
    const phone = order.phone;

    const appBaseUrl = resolveBaseUrl(request);
    const envCallback = process.env.PAYU_CALLBACK_URL;
    const callbackBase =
      envCallback && !envCallback.includes("localhost")
        ? envCallback
        : `${appBaseUrl}/api/payments/payu/callback`;
    const surl =
      process.env.PAYU_SUCCESS_URL || `${callbackBase}?next=success`;
    const furl =
      process.env.PAYU_FAILURE_URL || `${callbackBase}?next=failure`;
    const productinfo = `HaldiBliss Order ${order.id}`;

    const hashSequence = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`;
    const hash = sha512(hashSequence);

    const actionUrl =
      env === "live" ? "https://secure.payu.in/_payment" : "https://test.payu.in/_payment";

    return NextResponse.json({
      actionUrl,
      fields: {
        key,
        txnid,
        amount,
        productinfo,
        firstname,
        email,
        phone,
        surl,
        furl,
        hash,
        service_provider: "payu_paisa",
      },
    });
  } catch (error) {
    console.error("Error initiating PayU payment:", error);
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to initiate payment." }, { status: 500 });
  }
}
