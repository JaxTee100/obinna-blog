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

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function uniqueSlug(base: string, excludeId?: string) {
  let slug = base || "category";
  for (let i = 0; i < 6; i += 1) {
    const existing = await prisma.category.findUnique({ where: { slug } });
    if (!existing || (excludeId && existing.id === excludeId)) {
      return slug;
    }
    slug = `${base}-${Math.random().toString(36).slice(2, 6)}`;
  }
  return `${base}-${Date.now().toString(36)}`;
}

export async function GET() {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });
  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const body = (await req.json()) as {
    name?: string;
    slug?: string;
    description?: string;
  };

  const name = body.name?.trim();
  if (!name) {
    return NextResponse.json(
      { message: "Name is required." },
      { status: 400 }
    );
  }

  const baseSlug = slugify(body.slug?.trim() || name);
  const slug = await uniqueSlug(baseSlug);

  try {
    const category = await prisma.category.create({
      data: {
        name,
        slug,
        description: body.description?.trim() || null,
      },
    });

    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "P2002") {
      return NextResponse.json(
        { message: "Category slug must be unique." },
        { status: 400 }
      );
    }
    throw err;
  }
}
