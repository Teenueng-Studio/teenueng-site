import type { APIRoute } from "astro";
import { clearAdminCookie } from "../../../../utils/ruum-admin";

export const POST: APIRoute = async () =>
  new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "set-cookie": clearAdminCookie(),
    },
  });
