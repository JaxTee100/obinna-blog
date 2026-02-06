import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import DeleteAuthorButton from "@/app/components/admin/delete-author-button";

export const dynamic = "force-dynamic";

export default async function AdminAuthorsPage() {
  const authors = await prisma.author.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">Authors</h1>
            <p className="mt-2 text-sm text-slate-600">
              Manage contributor profiles.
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
              href="/admin/authors/new"
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              New author
            </Link>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-12 gap-4 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            <div className="col-span-4">Name</div>
            <div className="col-span-3">Email</div>
            <div className="col-span-3">Posts</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {authors.length === 0 ? (
            <div className="px-6 py-10 text-sm text-slate-600">
              No authors yet. Create your first author.
            </div>
          ) : (
            authors.map((author) => (
              <div
                key={author.id}
                className="grid grid-cols-12 items-center gap-4 border-b border-slate-100 px-6 py-4 text-sm text-slate-700 last:border-b-0"
              >
                <div className="col-span-4">
                  <p className="font-semibold text-slate-900">{author.name}</p>
                  {author.bio ? (
                    <p className="text-xs text-slate-500">{author.bio}</p>
                  ) : null}
                </div>
                <div className="col-span-3 text-slate-600">
                  {author.email ?? "-"}
                </div>
                <div className="col-span-3">{author._count.posts}</div>
                <div className="col-span-2 flex justify-end gap-3">
                  <Link
                    href={`/admin/authors/${author.id}`}
                    className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
                  >
                    Edit
                  </Link>
                  <DeleteAuthorButton authorId={author.id} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
