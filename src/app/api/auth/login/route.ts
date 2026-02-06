import { NextResponse } from "next/server";
import { setAdminSession } from "@/app/lib/auth/session";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const password = body?.password;

  const adminPass = process.env.ADMIN_PASSWORD;

  if (!adminPass) {
    return NextResponse.json(
      { message: "ADMIN_PASSWORD is not set" },
      { status: 500 }
    );
  }

  if (password !== adminPass) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  }

  await setAdminSession();
  return NextResponse.json({ ok: true });
}
