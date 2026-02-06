import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PostDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await prisma.post.findFirst({
    where: { slug: params.slug, published: true },
    include: { author: true, category: true },
  });

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-emerald-50 text-slate-900">
      <section className="border-b border-slate-200/70">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <Link
            href="/posts"
            className="text-sm font-semibold text-emerald-700"
          >
            &larr; Back to blog
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            {post.category.name}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-950">
            {post.title}
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            By {post.author.name}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        {post.coverImage ? (
          <img
            src={post.coverImage}
            alt={post.title}
            className="mb-10 w-full rounded-3xl border border-slate-200/80 shadow-xl"
          />
        ) : null}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {post.content}
          </div>
        </div>
      </section>
    </main>
  );
}
