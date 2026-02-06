"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Author = {
  id: string;
  name: string;
};

type Category = {
  id: string;
  name: string;
};

type Post = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  published: boolean;
  authorId: string;
  categoryId: string;
};

type PostFormProps = {
  mode: "create" | "edit";
  authors: Author[];
  categories: Category[];
  post?: Post;
};

export default function PostForm({ mode, authors, categories, post }: PostFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [coverImage, setCoverImage] = useState(post?.coverImage ?? "");
  const [published, setPublished] = useState(post?.published ?? false);
  const [authorId, setAuthorId] = useState(
    post?.authorId ?? authors[0]?.id ?? ""
  );
  const [categoryId, setCategoryId] = useState(
    post?.categoryId ?? categories[0]?.id ?? ""
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const hasOptions = useMemo(
    () => authors.length > 0 && categories.length > 0,
    [authors, categories]
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!hasOptions) {
      setError("Create at least one author and category before adding posts.");
      return;
    }

    setSaving(true);
    const payload = {
      title,
      excerpt,
      content,
      coverImage,
      published,
      authorId,
      categoryId,
    };

    const endpoint =
      mode === "edit" && post ? `/api/admin/posts/${post.id}` : "/api/admin/posts";
    const method = mode === "edit" ? "PUT" : "POST";

    const res = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data?.message ?? "Something went wrong.");
      return;
    }

    router.push("/admin/posts");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-6">
      {error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      {!hasOptions ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          You need at least one author and one category before creating posts.
        </div>
      ) : null}

      <div className="grid gap-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="Post title"
          required
        />
      </div>

      <div className="grid gap-2">
        <label
          className="text-sm font-semibold text-slate-700"
          htmlFor="excerpt"
        >
          Excerpt
        </label>
        <textarea
          id="excerpt"
          value={excerpt}
          onChange={(event) => setExcerpt(event.target.value)}
          className="min-h-[90px] rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="Short summary for previews"
          required
        />
      </div>

      <div className="grid gap-2">
        <label
          className="text-sm font-semibold text-slate-700"
          htmlFor="content"
        >
          Content (Markdown)
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="min-h-[220px] rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="Write your markdown content here..."
          required
        />
      </div>

      <div className="grid gap-2">
        <label
          className="text-sm font-semibold text-slate-700"
          htmlFor="coverImage"
        >
          Cover Image URL (optional)
        </label>
        <input
          id="coverImage"
          value={coverImage}
          onChange={(event) => setCoverImage(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="https://..."
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <label
            className="text-sm font-semibold text-slate-700"
            htmlFor="author"
          >
            Author
          </label>
          <select
            id="author"
            value={authorId}
            onChange={(event) => setAuthorId(event.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          >
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <label
            className="text-sm font-semibold text-slate-700"
            htmlFor="category"
          >
            Category
          </label>
          <select
            id="category"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="flex items-center gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={published}
          onChange={(event) => setPublished(event.target.checked)}
          className="h-4 w-4"
        />
        Publish immediately
      </label>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving || !hasOptions}
          className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : mode === "edit" ? "Update post" : "Create post"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/posts")}
          className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
