import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import PostForm from "@/app/components/admin/post-form";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  const [authors, categories] = await Promise.all([
    prisma.author.findMany({ orderBy: { name: "asc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/posts"
            className="text-sm font-semibold text-emerald-700"
          >
            &larr; Back to posts
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 transition hover:text-slate-900"
          >
            Home
          </Link>
        </div>
        <h1 className="mt-4 text-3xl font-bold text-slate-950">New post</h1>
        <p className="mt-2 text-sm text-slate-600">
          Write and publish a new article. Slugs are generated automatically
          from the title.
        </p>
        <PostForm mode="create" authors={authors} categories={categories} />
      </div>
    </main>
  );
}
