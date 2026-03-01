import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getVerifiedFirebaseUserId } from "@/lib/firebaseAdmin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function getCurrentUserOrUnauthorized(request: Request) {
  const uid = await getVerifiedFirebaseUserId(request);
  const user = await prisma.user.findUnique({ where: { id: uid } });
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function GET(request: Request) {
  try {
    const user = await getCurrentUserOrUnauthorized(request);
    return NextResponse.json({
      id: user.id,
      phone: user.phone,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to fetch user." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const uid = await getVerifiedFirebaseUserId(request);

    const { phone, role } = await request.json();

    // Check if the user already exists
    let user = await prisma.user.findUnique({
      where: { id: uid },
    });

    if (!user) {
      // Create a new user
      user = await prisma.user.create({
        data: {
          id: uid,
          phone,
          role,
        },
      });
    }

    // Generate a session token (mocked here, replace with real token logic)
    const token = "mocked_session_token";

    return NextResponse.json({ ...user, token });
  } catch (error) {
    console.error("Error creating/updating user:", error);
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to create or update user." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const user = await getCurrentUserOrUnauthorized(request);
    const body = (await request.json()) as { name?: string; email?: string };

    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();

    if (email && !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        name: name || null,
        email: email || null,
      },
    });

    return NextResponse.json({
      id: updated.id,
      phone: updated.phone,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      createdAt: updated.createdAt,
    });
  } catch (error) {
    console.error("Error updating user:", error);
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update profile." }, { status: 500 });
  }
}
