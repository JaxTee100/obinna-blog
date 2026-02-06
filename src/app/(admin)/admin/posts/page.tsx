import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import DeletePostButton from "@/app/components/admin/delete-post-button";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: "desc" },
    include: { author: true, category: true },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">Posts</h1>
            <p className="mt-2 text-sm text-slate-600">
              Create and manage your published content.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
            >
              Home
            </Link>
            <Link
              href="/admin/posts/new"
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              New post
            </Link>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-12 gap-4 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            <div className="col-span-5">Title</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Author</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-1 text-right">Actions</div>
          </div>

          {posts.length === 0 ? (
            <div className="px-6 py-10 text-sm text-slate-600">
              No posts yet. Create your first post.
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="grid grid-cols-12 items-center gap-4 border-b border-slate-100 px-6 py-4 text-sm text-slate-700 last:border-b-0"
              >
                <div className="col-span-5">
                  <p className="font-semibold text-slate-900">{post.title}</p>
                  <p className="text-xs text-slate-500">{post.slug}</p>
                </div>
                <div className="col-span-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      post.published
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                </div>
                <div className="col-span-2">{post.author.name}</div>
                <div className="col-span-2">{post.category.name}</div>
                <div className="col-span-1 flex justify-end gap-3">
                  <Link
                    href={`/admin/posts/${post.id}`}
                    className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
                  >
                    Edit
                  </Link>
                  <DeletePostButton postId={post.id} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
