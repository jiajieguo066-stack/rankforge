import { NextResponse } from "next/server";
import { brand } from "@/config/brand";
import { createSession, sessionCookieOptions, SESSION_COOKIE } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { error } from "@/lib/api";

export const runtime = "nodejs";

export async function POST() {
  const db = getDb();
  const user = db.prepare("SELECT id FROM users WHERE email = ?").get(brand.demo.email) as { id: string } | undefined;
  if (!user) return error("Demo workspace is not seeded.", 500);
  const session = createSession(db, user.id);
  const res = NextResponse.json({ ok: true, redirect: "/app" });
  res.cookies.set(SESSION_COOKIE, session.token, sessionCookieOptions(session.expires));
  return res;
}
