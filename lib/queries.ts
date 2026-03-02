import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";
import { Product } from "@/types/product";
import { Order } from "@/types/order";
import { unstable_noStore as noStore } from "next/cache";

// ─── Price helpers ────────────────────────────────────────────────────────────
// DB stores prices in paise; frontend uses rupees.
const toRs = (p: number) => p / 100;

// ─── Mappers ──────────────────────────────────────────────────────────────────
type DbProduct = Prisma.ProductGetPayload<Record<string, never>>;
type DbOrder = Prisma.OrderGetPayload<{
  include: { items: { include: { product: true } } };
}>;

function mapProduct(p: DbProduct): Product {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    imageUrl: p.imageUrl ?? undefined,
    description: p.description,
    longDescription: p.longDescription ?? undefined,
    price: toRs(p.price),
    originalPrice: p.originalPrice ? toRs(p.originalPrice) : undefined,
    category: p.category,
    tags: p.tags,
    stock: p.stock,
    unit: p.unit,
    featured: p.featured,
    gradient: p.gradient,
    benefits: p.benefits,
    ingredients: p.ingredients ?? undefined,
    createdAt: p.createdAt.toISOString(),
  };
}

function mapOrder(o: DbOrder): Order {
  return {
    id: o.id,
    userId: o.userId,
    subtotal: toRs(o.subtotal),
    deliveryFee: toRs(o.deliveryFee),
    total: toRs(o.total),
    status: o.status.toLowerCase() as Order["status"],
    paymentMethod: o.paymentMethod.toLowerCase() as Order["paymentMethod"],
    paymentStatus: o.paymentStatus.toLowerCase() as Order["paymentStatus"],
    paymentGateway: o.paymentGateway ?? undefined,
    paymentTxnId: o.paymentTxnId ?? undefined,
    paymentRefId: o.paymentRefId ?? undefined,
    address: {
      name: o.name,
      phone: o.phone,
      line1: o.line1,
      line2: o.line2 ?? undefined,
      city: o.city,
      state: o.state,
      pincode: o.pincode,
    },
    items: (o.items ?? []).map((i) => ({
      productId: i.productId,
      productName: i.product?.name ?? "",
      productImageUrl: i.product?.imageUrl ?? undefined,
      productGradient: i.product?.gradient ?? "from-haldi-200 to-haldi-500",
      quantity: i.quantity,
      price: toRs(i.price),
      unit: i.product?.unit ?? "",
    })),
    createdAt: o.createdAt.toISOString(),
    updatedAt: o.updatedAt.toISOString(),
  };
}

// ─── Product queries ──────────────────────────────────────────────────────────
export async function getProducts(filters?: { category?: string }) {
  noStore();
  const products = await prisma.product.findMany({
    where: {
      active: true,
      ...(filters?.category ? { category: filters.category } : {}),
    },
    orderBy: { createdAt: "asc" },
  });
  return products.map(mapProduct);
}

export async function getFeaturedProducts() {
  noStore();
  const products = await prisma.product.findMany({
    where: { active: true, featured: true },
    orderBy: { createdAt: "asc" },
    take: 6,
  });
  return products.map(mapProduct);
}

export async function getProductBySlug(slug: string) {
  noStore();
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return null;
  return mapProduct(product);
}

export async function getProductById(id: string) {
  noStore();
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return null;
  return mapProduct(product);
}

export async function getRelatedProducts(category: string, excludeId: string) {
  noStore();
  const products = await prisma.product.findMany({
    where: { active: true, category, id: { not: excludeId } },
    take: 4,
  });
  return products.map(mapProduct);
}

export async function getAllProductsAdmin() {
  noStore();
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });
  return products.map(mapProduct);
}

// ─── Order queries ────────────────────────────────────────────────────────────
export async function getAllOrdersAdmin() {
  noStore();
  const orders = await prisma.order.findMany({
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });
  return orders.map(mapOrder);
}

export async function getOrdersByUser(userId: string) {
  noStore();
  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });
  return orders.map(mapOrder);
}

// ─── Admin stats ──────────────────────────────────────────────────────────────
export async function getAdminStats() {
  noStore();
  const [productCount, orderCount, revenueAgg, totalStock] = await Promise.all([
    prisma.product.count({ where: { active: true } }),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.product.aggregate({ _sum: { stock: true } }),
  ]);

  return {
    productCount,
    orderCount,
    totalRevenue: toRs(revenueAgg._sum.total ?? 0),
    totalStock: totalStock._sum.stock ?? 0,
  };
}
