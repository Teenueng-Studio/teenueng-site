import { env } from "cloudflare:workers";

export const ADMIN_COOKIE = "ruum_admin";
export const ADMIN_TTL_SECONDS = 8 * 60 * 60;

const encoder = new TextEncoder();

interface AdminEnv {
  DB?: D1Database;
  RUUM_ADMIN_SESSION_SECRET?: string;
  RUUM_OIDC_ISSUER?: string;
  RUUM_OIDC_CLIENT_ID?: string;
  RUUM_OIDC_CLIENT_SECRET?: string;
  RUUM_OIDC_REDIRECT_URI?: string;
}

function adminEnv(): AdminEnv {
  return env as AdminEnv;
}

function sessionSecret(): string {
  return adminEnv().RUUM_ADMIN_SESSION_SECRET ?? "";
}

function b64url(value: string): string {
  return btoa(value).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

async function sign(value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(sessionSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}


export function oidcConfig() {
  const value = adminEnv();
  return {
    issuer: value.RUUM_OIDC_ISSUER ?? "https://auth.teenueng.com",
    clientId: value.RUUM_OIDC_CLIENT_ID ?? "",
    clientSecret: value.RUUM_OIDC_CLIENT_SECRET ?? "",
    redirectUri: value.RUUM_OIDC_REDIRECT_URI ?? "https://ruum.teenueng.com/api/auth/oidc/callback",
  };
}

export async function createAdminToken(email: string): Promise<string> {
  const expires = Math.floor(Date.now() / 1000) + ADMIN_TTL_SECONDS;
  const payload = `${b64url(email.toLowerCase())}.${expires}`;
  return `${payload}.${await sign(payload)}`;
}

export async function verifyAdminAccess(token: string | undefined): Promise<boolean> {
  if (!token || !sessionSecret()) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [emailPart, expires, signature] = parts;
  if (!/^\d+$/.test(expires) || Number(expires) < Math.floor(Date.now() / 1000)) return false;
  const expected = await sign(`${emailPart}.${expires}`);
  return constantTimeEqual(signature, expected);
}

export function cookieValue(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  for (const part of cookieHeader.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return undefined;
}

export async function hasAdminAccess(request: Request): Promise<boolean> {
  const raw = cookieValue(request.headers.get("cookie"), ADMIN_COOKIE);
  const token = raw ? decodeURIComponent(raw) : undefined;
  return verifyAdminAccess(token);
}

export function adminCookie(token: string, secure: boolean): string {
  return `${ADMIN_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${ADMIN_TTL_SECONDS}${secure ? "; Secure" : ""}`;
}

export function clearAdminCookie(): string {
  return `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;
}

export function adminDb(): D1Database | null {
  return adminEnv().DB ?? null;
}

export async function adminIpHash(request: Request): Promise<string> {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = request.headers.get("cf-connecting-ip") ?? forwarded ?? "unknown";
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(`${ip}|${sessionSecret()}`));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function recordSecurityEvent(
  db: D1Database,
  kind: string,
  ipHash: string,
  detail = "",
): Promise<void> {
  await db
    .prepare("INSERT INTO ruum_security_events (id, kind, ip_hash, detail, created_at) VALUES (?, ?, ?, ?, ?)")
    .bind(crypto.randomUUID(), kind, ipHash, detail.slice(0, 500), new Date().toISOString())
    .run();
}
