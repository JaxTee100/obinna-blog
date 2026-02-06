import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import PostForm from "@/app/components/admin/post-form";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: { id: string };
}) {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
  });

  const [authors, categories] = await Promise.all([
    prisma.author.findMany({ orderBy: { name: "asc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!post) {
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
          <h1 className="mt-6 text-2xl font-semibold text-slate-900">
            Post not found
          </h1>
        </div>
      </main>
    );
  }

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
        <h1 className="mt-4 text-3xl font-bold text-slate-950">Edit post</h1>
        <p className="mt-2 text-sm text-slate-600">
          Update content, status, and metadata.
        </p>
        <PostForm
          mode="edit"
          post={{
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            coverImage: post.coverImage,
            published: post.published,
            authorId: post.authorId,
            categoryId: post.categoryId,
          }}
          authors={authors}
          categories={categories}
        />
      </div>
    </main>
  );
}
