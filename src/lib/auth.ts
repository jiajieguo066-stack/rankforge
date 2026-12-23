import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import type Database from "better-sqlite3";
import { getDb } from "./db";
import { nowUtc, uid } from "./utils";
import type { User, Workspace } from "./types";

export const SESSION_COOKIE = "rf_session";
const SESSION_DAYS = 30;

export function hashPassword(password: string) {
  return bcrypt.hashSync(password, 10);
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compareSync(password, hash);
}

export function createSession(db: Database.Database, userId: string) {
  const token = uid("sess");
  const created = nowUtc();
  const expires = new Date(Date.now() + SESSION_DAYS * 86400000).toISOString();
  db.prepare("INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)").run(
    token,
    userId,
    created,
    expires,
  );
  return { token, expires };
}

export function getUserBySession(db: Database.Database, token: string | undefined | null): User | null {
  if (!token) return null;
  const row = db
    .prepare(
      `SELECT u.id, u.email, u.name, u.created_at
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > ?`,
    )
    .get(token, nowUtc()) as User | undefined;
  return row ?? null;
}

export function getWorkspaceForUser(db: Database.Database, userId: string): Workspace | null {
  return (db.prepare("SELECT * FROM workspaces WHERE user_id = ? LIMIT 1").get(userId) as Workspace | undefined) ?? null;
}

export async function readSessionToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value ?? null;
}

export async function requireAuth() {
  const db = getDb();
  const token = await readSessionToken();
  const user = getUserBySession(db, token);
  if (!user) return null;
  const workspace = getWorkspaceForUser(db, user.id);
  if (!workspace) return null;
  return { db, user, workspace, token };
}

export function sessionCookieOptions(expires: string) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    expires: new Date(expires),
  };
}

export function createUserWithWorkspace(
  db: Database.Database,
  input: { email: string; password: string; name?: string; workspaceName?: string },
) {
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(input.email.toLowerCase());
  if (existing) throw new Error("An account with this email already exists.");
  const userId = uid("usr");
  const workspaceId = uid("ws");
  const created = nowUtc();
  const tx = db.transaction(() => {
    db.prepare("INSERT INTO users (id, email, password_hash, name, created_at) VALUES (?, ?, ?, ?, ?)").run(
      userId,
      input.email.toLowerCase(),
      hashPassword(input.password),
      input.name ?? null,
      created,
    );
    db.prepare(
      `INSERT INTO workspaces (id, user_id, name, domain, timezone, locale, currency, cadence, plan, plan_status, created_at)
       VALUES (?, ?, ?, ?, 'UTC', 'en', 'USD', 'daily', 'trial', 'trialing', ?)`,
    ).run(workspaceId, userId, input.workspaceName || "My workspace", null, created);
    db.prepare(
      `INSERT INTO brand_dna (workspace_id, source_url, niche, audience, tone, cta_rules, competitor_keywords, language, sample_copy, updated_at)
       VALUES (?, NULL, NULL, NULL, NULL, NULL, '[]', 'en', NULL, ?)`,
    ).run(workspaceId, created);
  });
  tx();
  return { userId, workspaceId };
}
