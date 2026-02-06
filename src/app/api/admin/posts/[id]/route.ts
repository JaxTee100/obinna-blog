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
  let slug = base || "post";
  for (let i = 0; i < 6; i += 1) {
    const existing = await prisma.post.findUnique({ where: { slug } });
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
  const post = await prisma.post.findUnique({
    where: { id },
    include: { author: true, category: true },
  });

  if (!post) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ post });
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const { id } = await params;
  const body = (await req.json()) as {
    title?: string;
    excerpt?: string;
    content?: string;
    coverImage?: string;
    published?: boolean;
    authorId?: string;
    categoryId?: string;
  };

  const data: {
    title?: string;
    excerpt?: string;
    content?: string;
    coverImage?: string | null;
    published?: boolean;
    authorId?: string;
    categoryId?: string;
    slug?: string;
  } = {};

  if (body.title?.trim()) {
    data.title = body.title.trim();
    const baseSlug = slugify(data.title);
    data.slug = await uniqueSlug(baseSlug, id);
  }

  if (body.excerpt !== undefined) data.excerpt = body.excerpt.trim();
  if (body.content !== undefined) data.content = body.content.trim();
  if (body.coverImage !== undefined) {
    data.coverImage = body.coverImage.trim() || null;
  }
  if (body.published !== undefined) data.published = Boolean(body.published);
  if (body.authorId) data.authorId = body.authorId.trim();
  if (body.categoryId) data.categoryId = body.categoryId.trim();

  const post = await prisma.post.update({
    where: { id },
    data,
  });

  return NextResponse.json({ post });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const { id } = await params;
  await prisma.post.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
