import type { APIRoute } from "astro";
import { oidcConfig } from "../../../../../utils/ruum-admin";

function b64url(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export const GET: APIRoute = async ({ request }) => {
  const config = oidcConfig();
  if (!config.clientId) return new Response("OIDC is not configured", { status: 503 });

  const state = crypto.randomUUID();
  const verifierBytes = crypto.getRandomValues(new Uint8Array(32));
  const verifier = b64url(verifierBytes);
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  const challenge = b64url(new Uint8Array(digest));

  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: "code",
    scope: "openid profile email urn:zitadel:iam:org:project:roles",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  });

  const secure = new URL(request.url).protocol === "https:";
  const cookie = `ruum_oidc=${encodeURIComponent(`${state}:${verifier}`)}; Path=/api/auth/oidc; HttpOnly; SameSite=Lax; Max-Age=600${secure ? "; Secure" : ""}`;
  return new Response(null, {
    status: 302,
    headers: {
      location: `${config.issuer.replace(/\/$/, "")}/oauth/v2/authorize?${params}`,
      "set-cookie": cookie,
      "cache-control": "no-store",
    },
  });
};
