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

export async function GET() {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: "desc" },
    include: { author: true, category: true },
  });
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const body = (await req.json()) as {
    title?: string;
    excerpt?: string;
    content?: string;
    coverImage?: string;
    published?: boolean;
    authorId?: string;
    categoryId?: string;
  };

  const title = body.title?.trim();
  const excerpt = body.excerpt?.trim();
  const content = body.content?.trim();
  const authorId = body.authorId?.trim();
  const categoryId = body.categoryId?.trim();

  if (!title || !excerpt || !content || !authorId || !categoryId) {
    return NextResponse.json(
      { message: "Title, excerpt, content, author, and category are required." },
      { status: 400 }
    );
  }

  const baseSlug = slugify(title);
  const slug = await uniqueSlug(baseSlug);

  const post = await prisma.post.create({
    data: {
      title,
      slug,
      excerpt,
      content,
      coverImage: body.coverImage?.trim() || null,
      published: Boolean(body.published),
      authorId,
      categoryId,
    },
  });

  return NextResponse.json({ post }, { status: 201 });
}
