import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/lib/prisma";
import CategoryForm from "@/app/components/admin/category-form";

export const dynamic = "force-dynamic";

export default async function EditCategoryPage({
  params,
}: {
  params: { id: string };
}) {
  const category = await prisma.category.findUnique({
    where: { id: params.id },
  });

  if (!category) {
    notFound();
  }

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
        <h1 className="mt-4 text-3xl font-bold text-slate-950">
          Edit category
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Update the category name, slug, or description.
        </p>
        <CategoryForm mode="edit" category={category} />
      </div>
    </main>
  );
}
