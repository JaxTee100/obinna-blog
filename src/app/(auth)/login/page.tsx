"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setErr(data?.message ?? "Login failed");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main style={{ maxWidth: 420, margin: "40px auto" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>Admin Login</h1>
      <form onSubmit={onSubmit} style={{ marginTop: 16, display: "grid", gap: 12 }}>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin password"
          type="password"
          style={{ padding: 10, border: "1px solid #ccc", borderRadius: 8 }}
        />
        <button
          disabled={loading}
          style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        {err && <p style={{ color: "crimson" }}>{err}</p>}
      </form>
    </main>
  );
}