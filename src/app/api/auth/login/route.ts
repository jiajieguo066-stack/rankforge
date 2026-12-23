import { NextResponse } from "next/server";
import { createSession, sessionCookieOptions, SESSION_COOKIE, verifyPassword } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { error } from "@/lib/api";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { email?: string; password?: string };
  if (!body.email || !body.password) return error("Email and password are required.");
  const db = getDb();
  const user = db.prepare("SELECT id, password_hash FROM users WHERE email = ?").get(body.email.toLowerCase()) as
    | { id: string; password_hash: string }
    | undefined;
  if (!user || !verifyPassword(body.password, user.password_hash)) return error("Invalid email or password.", 401);
  const session = createSession(db, user.id);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, session.token, sessionCookieOptions(session.expires));
  return res;
}
