import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    ...product,
    price: product.price / 100,
    originalPrice: product.originalPrice ? product.originalPrice / 100 : null,
  });
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await request.json();

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.slug !== undefined && { slug: data.slug }),
      ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl || null }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.longDescription !== undefined && { longDescription: data.longDescription }),
      ...(data.price !== undefined && { price: Math.round(data.price * 100) }),
      ...(data.originalPrice !== undefined && {
        originalPrice: data.originalPrice ? Math.round(data.originalPrice * 100) : null,
      }),
      ...(data.category !== undefined && { category: data.category }),
      ...(data.tags !== undefined && { tags: data.tags }),
      ...(data.stock !== undefined && { stock: data.stock }),
      ...(data.unit !== undefined && { unit: data.unit }),
      ...(data.featured !== undefined && { featured: data.featured }),
      ...(data.gradient !== undefined && { gradient: data.gradient }),
      ...(data.benefits !== undefined && { benefits: data.benefits }),
      ...(data.ingredients !== undefined && { ingredients: data.ingredients }),
    },
  });

  return NextResponse.json({
    ...product,
    price: product.price / 100,
    originalPrice: product.originalPrice ? product.originalPrice / 100 : null,
  });
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Soft delete — set active: false
  await prisma.product.update({ where: { id }, data: { active: false } });
  return NextResponse.json({ success: true });
}
