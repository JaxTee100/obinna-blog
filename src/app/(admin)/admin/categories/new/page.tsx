import Link from "next/link";
import CategoryForm from "@/app/components/admin/category-form";

export const dynamic = "force-dynamic";

export default function NewCategoryPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/categories"
            className="text-sm font-semibold text-emerald-700"
          >
            &larr; Back to categories
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 transition hover:text-slate-900"
          >
            Home
          </Link>
        </div>
        <h1 className="mt-4 text-3xl font-bold text-slate-950">New category</h1>
        <p className="mt-2 text-sm text-slate-600">
          Create a new category to organize your content.
        </p>
        <CategoryForm mode="create" />
      </div>
    </main>
  );
}
