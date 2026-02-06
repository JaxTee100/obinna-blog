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

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const { id } = await params;
  const category = await prisma.category.findUnique({
    where: { id },
  });

  if (!category) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ category });
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const { id } = await params;
  const body = (await req.json()) as {
    name?: string;
    slug?: string;
    description?: string;
  };

  const data: {
    name?: string;
    slug?: string;
    description?: string | null;
  } = {};

  if (body.name?.trim()) {
    data.name = body.name.trim();
  }

  if (body.slug !== undefined) {
    const base = body.slug.trim() || body.name?.trim() || "category";
    data.slug = await uniqueSlug(slugify(base), id);
  }

  if (body.description !== undefined) {
    data.description = body.description.trim() || null;
  }

  try {
    const category = await prisma.category.update({
      where: { id },
      data,
    });

    return NextResponse.json({ category });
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

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  try {
    const { id } = await params;
    await prisma.category.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "P2003") {
      return NextResponse.json(
        {
          message:
            "Cannot delete category while posts are linked. Reassign posts first.",
        },
        { status: 400 }
      );
    }
    throw err;
  }
}
