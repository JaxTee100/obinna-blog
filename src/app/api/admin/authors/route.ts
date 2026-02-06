import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { isAdmin } from "@/app/lib/auth/session";
import { requireAdmin } from "@/app/lib/auth/role";

async function ensureAdmin() {
  try {
    requireAdmin(await isAdmin());
    return null;
  } catch (err) {
    const status = (err as { status?: number }).status ?? 401;
    return NextResponse.json({ message: "Unauthorized" }, { status });
  }
}

export async function GET() {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const authors = await prisma.author.findMany({
    orderBy: { name: "asc" },
  });
  return NextResponse.json({ authors });
}

export async function POST(req: Request) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const body = (await req.json()) as {
    name?: string;
    email?: string;
    bio?: string;
    avatarUrl?: string;
  };

  const name = body.name?.trim();
  if (!name) {
    return NextResponse.json(
      { message: "Name is required." },
      { status: 400 }
    );
  }

  try {
    const author = await prisma.author.create({
      data: {
        name,
        email: body.email?.trim() || null,
        bio: body.bio?.trim() || null,
        avatarUrl: body.avatarUrl?.trim() || null,
      },
    });

    return NextResponse.json({ author }, { status: 201 });
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "P2002") {
      return NextResponse.json(
        { message: "Author email must be unique." },
        { status: 400 }
      );
    }
    throw err;
  }
}
