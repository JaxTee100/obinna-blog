import { cookies } from "next/headers";

const ADMIN_COOKIE = "admin_session";

// MVP: set a cookie if password matches an env var
export async function isAdmin(): Promise<boolean> {
  const c = (await cookies()).get(ADMIN_COOKIE)?.value;
  return c === "1";
}

export async function setAdminSession(): Promise<void> {
  (await cookies()).set(ADMIN_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
  });
}

export async function clearAdminSession(): Promise<void> {
  (await cookies()).delete(ADMIN_COOKIE);
}
