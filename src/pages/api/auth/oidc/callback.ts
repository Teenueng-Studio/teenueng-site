import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  adminCookie,
  adminDb,
  adminIpHash,
  clearAdminCookie,
  cookieValue,
  createAdminToken,
  oidcConfig,
  recordSecurityEvent,
} from "../../../../utils/ruum-admin";

const redirect = (location: string, cookies: string[] = []) => {
  const headers = new Headers({ location, "cache-control": "no-store" });
  for (const cookie of cookies) headers.append("set-cookie", cookie);
  return new Response(null, { status: 302, headers });
};

export const GET: APIRoute = async ({ request, url }) => {
  const config = oidcConfig();
  const error = (reason: string) => redirect(`/admin?error=${reason}`, [clearAdminCookie()]);

  if (!config.clientId || !config.clientSecret) return error("config");
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!code || !state) return error("missing");

  const raw = cookieValue(request.headers.get("cookie"), "ruum_oidc");
  const [cookieState, verifier] = raw ? decodeURIComponent(raw).split(":") : [];
  if (!cookieState || !verifier || cookieState !== state) return error("state");

  const tokenResponse = await fetch(`${config.issuer.replace(/\/$/, "")}/oauth/v2/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: config.redirectUri,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      code_verifier: verifier,
    }),
  });
  if (!tokenResponse.ok) return error("token");
  const tokens = (await tokenResponse.json()) as { access_token?: string; id_token?: string };
  if (!tokens.access_token) return error("token");

  const userinfoResponse = await fetch(`${config.issuer.replace(/\/$/, "")}/oidc/v1/userinfo`, {
    headers: { authorization: `Bearer ${tokens.access_token}` },
  });
  if (!userinfoResponse.ok) return error("userinfo");
  const profile = (await userinfoResponse.json()) as {
    email?: string;
    email_verified?: boolean;
  };
  const email = (profile.email ?? "").toLowerCase();
  if (!email || profile.email_verified === false) return error("unauthorized");

  const roleName = (env as { RUUM_ADMIN_ROLE?: string }).RUUM_ADMIN_ROLE ?? "admin";
  const projectId = (env as { RUUM_ADMIN_PROJECT_ID?: string }).RUUM_ADMIN_PROJECT_ID ?? "402278530311782403";
  const roleClaim = `urn:zitadel:iam:org:project:${projectId}:roles`;
  let roleGranted = false;
  const roleMaps: unknown[] = [];
  if (tokens.id_token) {
    try {
      const part = tokens.id_token.split(".")[1];
      const padded = part.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat((4 - (part.length % 4)) % 4);
      const payload = JSON.parse(atob(padded)) as Record<string, unknown>;
      roleMaps.push(payload[roleClaim]);
    } catch {
      // A missing malformed claim fails closed below.
    }
  }
  roleMaps.push((profile as Record<string, unknown>)[roleClaim]);
  for (const roles of roleMaps) {
    if (!roles || typeof roles !== "object") continue;
    if (Object.hasOwn(roles, roleName)) {
      roleGranted = true;
      break;
    }
  }

  if (!roleGranted) return error("unauthorized");

  const db = adminDb();
  if (db) {
    try {
      await recordSecurityEvent(db, "login-success", await adminIpHash(request), email);
    } catch {
      // Authentication must still succeed if audit logging is unavailable.
    }
  }

  const secure = url.protocol === "https:";
  const token = await createAdminToken(email);
  const clearOidc = `ruum_oidc=; Path=/api/auth/oidc; HttpOnly; SameSite=Lax; Max-Age=0${secure ? "; Secure" : ""}`;
  return redirect("/admin", [adminCookie(token, secure), clearOidc]);
};
