import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");

  const products = await prisma.product.findMany({
    where: {
      active: true,
      ...(category ? { category } : {}),
      ...(featured === "true" ? { featured: true } : {}),
    },
    orderBy: { createdAt: "asc" },
  });

  return NextResponse.json(
    products.map((p) => ({
      ...p,
      price: p.price / 100,
      originalPrice: p.originalPrice ? p.originalPrice / 100 : null,
    }))
  );
}

export async function POST(request: Request) {
  const data = await request.json();

  const product = await prisma.product.create({
    data: {
      name: data.name,
      slug: data.slug,
      imageUrl: data.imageUrl || null,
      description: data.description,
      longDescription: data.longDescription || null,
      price: Math.round(data.price * 100),
      originalPrice: data.originalPrice ? Math.round(data.originalPrice * 100) : null,
      category: data.category,
      tags: data.tags || [],
      stock: data.stock,
      unit: data.unit,
      featured: data.featured || false,
      gradient: data.gradient || "from-haldi-200 to-haldi-500",
      benefits: data.benefits || [],
      ingredients: data.ingredients || null,
    },
  });

  return NextResponse.json(
    { ...product, price: product.price / 100, originalPrice: product.originalPrice ? product.originalPrice / 100 : null },
    { status: 201 }
  );
}
