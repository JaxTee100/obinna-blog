import Link from "next/link";
import Navbar from "./components/navbar";
import AboutSection from "./components/about-section";
import { prisma } from "./lib/prisma";

async function getRecentPosts() {
  try {
    return await prisma.post.findMany({
      where: { published: true },
      orderBy: { updatedAt: "desc" },
      take: 3,
      include: { author: true, category: true },
    });
  } catch {
    return null;
  }
}

export default function HomePage() {
  const recentPostsPromise = getRecentPosts();

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-emerald-50 text-slate-900">
      <Navbar />

      <section id="home" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Storytelling for modern builders
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Obinna Writes
            </h1>
            <p className="mt-4 text-lg text-slate-700">
              A home for essays on product craft, faith, and the quiet discipline
              of showing up every day. Read, reflect, and build with clarity.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                href="#blog"
              >
                Read the latest
              </a>
              <a
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
                href="#contact"
              >
                Work with me
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img
              src="https://images.unsplash.com/photo-1759830849296-b4339df60c58?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1200"
              alt="Portrait of a man"
              className="animate-float w-full max-w-md rounded-3xl border border-slate-200/80 shadow-2xl"
            />
          </div>
        </div>
      </section>

      <AboutSection />

      <section
        id="recent"
        className="scroll-mt-24 border-t border-slate-200/70"
      >
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">
                Recently Added
              </h2>
              <p className="mt-2 text-slate-600">
                Fresh writing, straight from the desk.
              </p>
            </div>
            <Link
              className="text-sm font-semibold text-emerald-700"
              href="/posts"
            >
              Browse the blog
            </Link>
          </div>
          <RecentPostsBlock postsPromise={recentPostsPromise} />
        </div>
      </section>

      <section id="blog" className="scroll-mt-24 border-t border-slate-200/70">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">Blog</h2>
              <p className="mt-2 text-slate-600">
                Recent essays and field notes.
              </p>
            </div>
            <Link className="text-sm font-semibold text-emerald-700" href="/posts">
              View all posts
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "The Quiet Power of Weekly Rituals",
                summary:
                  "How small, consistent checkpoints restore clarity in chaotic seasons.",
                tag: "Habits",
              },
              {
                title: "Designing for Attention, Not Noise",
                summary:
                  "Why thoughtful product writing is a competitive advantage.",
                tag: "Product",
              },
              {
                title: "Faith and the Long Game",
                summary:
                  "Building in public while honoring private convictions.",
                tag: "Story",
              },
            ].map((post) => (
              <article
                key={post.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  {post.tag}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{post.summary}</p>
                <button className="mt-4 text-sm font-semibold text-slate-800">
                  Read more
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-slate-200/70">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-bold text-slate-950">Contact</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Want to collaborate, invite Obinna to speak, or request a custom
            essay? Send a note and we will respond within two business days.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Writing & Consulting
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Email: hello@obinnawrites.com
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Based in Lagos · Available worldwide
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Newsletter
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Weekly notes on craft, discipline, and meaningful work.
              </p>
              <button className="mt-4 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
                Join the list
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

async function RecentPostsBlock({
  postsPromise,
}: {
  postsPromise: ReturnType<typeof getRecentPosts>;
}) {
  const posts = await postsPromise;

  if (!posts) {
    return (
      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-6 py-6 text-sm text-amber-800">
        Connect the database to show recently added posts.
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-6 text-sm text-slate-600">
        No published posts yet.
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {posts.map((post) => (
        <article
          key={post.id}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            {post.category.name}
          </p>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">
            {post.title}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
          <p className="mt-4 text-xs font-semibold text-slate-500">
            By {post.author.name}
          </p>
          <Link
            href={`/posts/${post.slug}`}
            className="mt-4 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            Read post
          </Link>
        </article>
      ))}
    </div>
  );
}
