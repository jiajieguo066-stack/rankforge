import { NextResponse } from "next/server";
import { requireAuth } from "./auth";

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export function error(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function withAuth() {
  const auth = await requireAuth();
  if (!auth) return { auth: null, response: error("Unauthorized", 401) };
  return { auth, response: null };
}
