import Link from "next/link";
import { prisma } from "@/app/lib/prisma";

export const dynamic = "force-dynamic";

async function getPosts() {
  try {
    return await prisma.post.findMany({
      where: { published: true },
      orderBy: { updatedAt: "desc" },
      include: { author: true, category: true },
    });
  } catch {
    return null;
  }
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fbf8f1] text-slate-900">
      <div className="pointer-events-none absolute left-0 top-0 h-[360px] w-[360px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-emerald-200/60 blur-[90px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] translate-x-1/4 translate-y-1/4 rounded-full bg-amber-200/70 blur-[110px]" />

      <section className="relative border-b border-slate-200/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-700">
              The Journal
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Essays that feel like a deep breath.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Thoughtful writing on product craft, faith, and the quiet
              discipline of showing up every day.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-lg backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Reading Rhythm
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-900">
              Fresh posts appear here the moment they publish.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Start with the most recent, then wander by topic.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        {posts === null ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-6 py-6 text-sm text-amber-800">
            Connect the database to load blog posts.
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-6 text-sm text-slate-600">
            No published posts yet.
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group flex h-full flex-col rounded-3xl border border-slate-200/70 bg-white p-7 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.7)] transition hover:-translate-y-1 hover:shadow-[0_28px_70px_-40px_rgba(15,23,42,0.8)]"
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
                  <span>{post.category.name}</span>
                  <span className="text-slate-400">New</span>
                </div>
                <h2 className="mt-4 text-xl font-semibold leading-snug text-slate-900 group-hover:text-emerald-700">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  <span>{post.author.name}</span>
                  <span>Read</span>
                </div>
                <Link
                  href={`/posts/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition group-hover:text-emerald-700"
                >
                  Read post
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
