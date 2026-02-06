"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Author = {
  id: string;
  name: string;
  email: string | null;
  bio: string | null;
  avatarUrl: string | null;
};

type AuthorFormProps = {
  mode: "create" | "edit";
  author?: Author;
};

export default function AuthorForm({ mode, author }: AuthorFormProps) {
  const router = useRouter();
  const [name, setName] = useState(author?.name ?? "");
  const [email, setEmail] = useState(author?.email ?? "");
  const [bio, setBio] = useState(author?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState(author?.avatarUrl ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      name,
      email,
      bio,
      avatarUrl,
    };

    const endpoint =
      mode === "edit" && author
        ? `/api/admin/authors/${author.id}`
        : "/api/admin/authors";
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

    router.push("/admin/authors");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-6">
      {error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="Author name"
          required
        />
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="email">
          Email (optional)
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="author@example.com"
        />
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="bio">
          Bio (optional)
        </label>
        <textarea
          id="bio"
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          className="min-h-[90px] rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="Short author bio"
        />
      </div>

      <div className="grid gap-2">
        <label
          className="text-sm font-semibold text-slate-700"
          htmlFor="avatarUrl"
        >
          Avatar URL (optional)
        </label>
        <input
          id="avatarUrl"
          value={avatarUrl}
          onChange={(event) => setAvatarUrl(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
          placeholder="https://..."
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : mode === "edit" ? "Update author" : "Create author"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/authors")}
          className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
