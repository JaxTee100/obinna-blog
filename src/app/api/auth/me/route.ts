import { NextResponse } from "next/server";
import { isAdmin } from "@/app/lib/auth/session";

export async function GET() {
  return NextResponse.json({ isAdmin: await isAdmin() });
}
