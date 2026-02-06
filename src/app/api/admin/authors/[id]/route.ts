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

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  const { id } = await params;
  const author = await prisma.author.findUnique({
    where: { id },
  });

  if (!author) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ author });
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
    email?: string;
    bio?: string;
    avatarUrl?: string;
  };

  const data: {
    name?: string;
    email?: string | null;
    bio?: string | null;
    avatarUrl?: string | null;
  } = {};

  if (body.name?.trim()) data.name = body.name.trim();
  if (body.email !== undefined) data.email = body.email.trim() || null;
  if (body.bio !== undefined) data.bio = body.bio.trim() || null;
  if (body.avatarUrl !== undefined) {
    data.avatarUrl = body.avatarUrl.trim() || null;
  }

  try {
    const author = await prisma.author.update({
      where: { id },
      data,
    });

    return NextResponse.json({ author });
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

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await ensureAdmin();
  if (auth) return auth;

  try {
    const { id } = await params;
    await prisma.author.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "P2003") {
      return NextResponse.json(
        {
          message:
            "Cannot delete author while posts are linked. Reassign posts first.",
        },
        { status: 400 }
      );
    }
    throw err;
  }
}
