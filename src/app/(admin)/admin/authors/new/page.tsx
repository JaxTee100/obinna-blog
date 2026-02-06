import Link from "next/link";
import AuthorForm from "@/app/components/admin/author-form";

export const dynamic = "force-dynamic";

export default function NewAuthorPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/authors"
            className="text-sm font-semibold text-emerald-700"
          >
            &larr; Back to authors
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 transition hover:text-slate-900"
          >
            Home
          </Link>
        </div>
        <h1 className="mt-4 text-3xl font-bold text-slate-950">New author</h1>
        <p className="mt-2 text-sm text-slate-600">
          Create a new author profile.
        </p>
        <AuthorForm mode="create" />
      </div>
    </main>
  );
}
