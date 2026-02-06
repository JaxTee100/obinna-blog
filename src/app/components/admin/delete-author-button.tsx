"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type DeleteAuthorButtonProps = {
  authorId: string;
};

export default function DeleteAuthorButton({ authorId }: DeleteAuthorButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    const ok = window.confirm(
      "Delete this author? Posts linked to them will block deletion."
    );
    if (!ok) return;

    setLoading(true);
    const res = await fetch(`/api/admin/authors/${authorId}`, { method: "DELETE" });
    setLoading(false);

    if (res.ok) {
      router.refresh();
      return;
    }

    const data = await res.json().catch(() => ({}));
    const message = data?.message ?? "Unable to delete author.";
    window.alert(message);
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="text-sm font-semibold text-rose-600 transition hover:text-rose-700 disabled:opacity-60"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}
