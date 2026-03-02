import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { prisma } from "@/lib/db";
import { OrderStatus, PaymentStatus } from "@prisma/client";

function sha512(value: string) {
  return createHash("sha512").update(value).digest("hex");
}

function secureEqual(a: string, b: string) {
  return a.toLowerCase() === b.toLowerCase();
}

function buildReverseHash(data: {
  key: string;
  salt: string;
  status: string;
  txnid: string;
  amount: string;
  productinfo: string;
  firstname: string;
  email: string;
  additionalCharges?: string;
  udf1?: string;
  udf2?: string;
  udf3?: string;
  udf4?: string;
  udf5?: string;
  udf6?: string;
  udf7?: string;
  udf8?: string;
  udf9?: string;
  udf10?: string;
}) {
  const core = [
    data.salt,
    data.status,
    data.udf10 || "",
    data.udf9 || "",
    data.udf8 || "",
    data.udf7 || "",
    data.udf6 || "",
    data.udf5 || "",
    data.udf4 || "",
    data.udf3 || "",
    data.udf2 || "",
    data.udf1 || "",
    data.email,
    data.firstname,
    data.productinfo,
    data.amount,
    data.txnid,
    data.key,
  ].join("|");

  if (data.additionalCharges) {
    return `${data.additionalCharges}|${core}`;
  }
  return core;
}

function redirectToResult(baseUrl: string, next: "success" | "failure", orderId?: string, reason?: string) {
  const url = new URL(`/payment/${next}`, baseUrl);
  if (orderId) url.searchParams.set("orderId", orderId);
  if (reason) url.searchParams.set("reason", reason);
  return NextResponse.redirect(url);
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
  const requestUrl = new URL(request.url);
  const appBaseUrl = resolveBaseUrl(request);
  const nextParam = requestUrl.searchParams.get("next");
  const preferredNext = nextParam === "success" ? "success" : "failure";

  try {
    const form = await request.formData();

    const key = String(form.get("key") || "");
    const txnid = String(form.get("txnid") || "");
    const amount = String(form.get("amount") || "");
    const productinfo = String(form.get("productinfo") || "");
    const firstname = String(form.get("firstname") || "");
    const email = String(form.get("email") || "");
    const status = String(form.get("status") || "").toLowerCase();
    const hash = String(form.get("hash") || "");
    const mihpayid = String(form.get("mihpayid") || "");
    const mode = String(form.get("mode") || "");
    const additionalCharges = String(form.get("additionalCharges") || "");

    const udf1 = String(form.get("udf1") || "");
    const udf2 = String(form.get("udf2") || "");
    const udf3 = String(form.get("udf3") || "");
    const udf4 = String(form.get("udf4") || "");
    const udf5 = String(form.get("udf5") || "");
    const udf6 = String(form.get("udf6") || "");
    const udf7 = String(form.get("udf7") || "");
    const udf8 = String(form.get("udf8") || "");
    const udf9 = String(form.get("udf9") || "");
    const udf10 = String(form.get("udf10") || "");

    const expectedKey = process.env.PAYU_KEY || "";
    const salt = process.env.PAYU_SALT || "";
    if (!expectedKey || !salt) {
      return redirectToResult(appBaseUrl, "failure", txnid, "payu_not_configured");
    }

    const reverseHashString = buildReverseHash({
      key: expectedKey,
      salt,
      status,
      txnid,
      amount,
      productinfo,
      firstname,
      email,
      additionalCharges: additionalCharges || undefined,
      udf1,
      udf2,
      udf3,
      udf4,
      udf5,
      udf6,
      udf7,
      udf8,
      udf9,
      udf10,
    });
    const calculated = sha512(reverseHashString);

    const validHash = secureEqual(hash, calculated);
    const validKey = key === expectedKey;
    if (!validHash || !validKey || !txnid) {
      await prisma.order
        .update({
          where: { id: txnid },
          data: {
            status: OrderStatus.CANCELLED,
            paymentStatus: PaymentStatus.FAILED,
            paymentRefId: mihpayid || null,
            paymentTxnId: txnid,
            paymentGateway: mode ? `PAYU:${mode}` : "PAYU",
          },
        })
        .catch(() => null);
      return redirectToResult(appBaseUrl, "failure", txnid || undefined, "invalid_signature");
    }

    const success = status === "success";
    const mappedStatus = success ? OrderStatus.CONFIRMED : OrderStatus.CANCELLED;
    const mappedPaymentStatus = success ? PaymentStatus.SUCCESS : PaymentStatus.FAILED;

    await prisma.order.update({
      where: { id: txnid },
      data: {
        status: mappedStatus,
        paymentStatus: mappedPaymentStatus,
        paymentRefId: mihpayid || null,
        paymentTxnId: txnid,
        paymentGateway: mode ? `PAYU:${mode}` : "PAYU",
      },
    });

    return redirectToResult(appBaseUrl, success ? "success" : "failure", txnid);
  } catch (error) {
    console.error("PayU callback error:", error);
    return redirectToResult(appBaseUrl, preferredNext, undefined, "callback_error");
  }
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const appBaseUrl = resolveBaseUrl(request);
  const nextParam = requestUrl.searchParams.get("next");
  const orderId = requestUrl.searchParams.get("orderId") || undefined;
  const next = nextParam === "success" ? "success" : "failure";
  return redirectToResult(appBaseUrl, next, orderId, "invalid_callback_method");
}
