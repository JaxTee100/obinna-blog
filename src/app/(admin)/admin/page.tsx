import Link from "next/link";

export const dynamic = "force-dynamic";

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">Dashboard</h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Manage posts, organize categories, and curate author profiles.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
          >
            Home
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Link
            href="/admin/posts"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-lg font-semibold text-slate-900">Posts</h2>
            <p className="mt-2 text-sm text-slate-600">
              Create, edit, and publish articles.
            </p>
          </Link>
          <Link
            href="/admin/categories"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-lg font-semibold text-slate-900">Categories</h2>
            <p className="mt-2 text-sm text-slate-600">
              Organize content by theme.
            </p>
          </Link>
          <Link
            href="/admin/authors"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-lg font-semibold text-slate-900">Authors</h2>
            <p className="mt-2 text-sm text-slate-600">
              Manage contributor profiles.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
