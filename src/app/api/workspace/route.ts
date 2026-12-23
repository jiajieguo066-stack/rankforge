import { NextResponse } from "next/server";
import { withAuth, json } from "@/lib/api";
import { deleteWorkspace } from "@/lib/queries";
import { SESSION_COOKIE } from "@/lib/auth";

export const runtime = "nodejs";

export async function DELETE() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  deleteWorkspace(auth.db, auth.workspace.id, auth.user.id);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", expires: new Date(0) });
  return res;
}

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  return json({ workspace: auth.workspace });
}
