import { NextResponse } from "next/server";
import { createSession, createUserWithWorkspace, sessionCookieOptions, SESSION_COOKIE } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { error } from "@/lib/api";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { email?: string; password?: string; name?: string };
  if (!body.email || !body.password || body.password.length < 4) {
    return error("Email and a password of at least 4 characters are required.");
  }
  try {
    const db = getDb();
    const { userId } = createUserWithWorkspace(db, {
      email: body.email,
      password: body.password,
      name: body.name,
    });
    const session = createSession(db, userId);
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, session.token, sessionCookieOptions(session.expires));
    return res;
  } catch (e) {
    return error(e instanceof Error ? e.message : "Could not create account.");
  }
}
