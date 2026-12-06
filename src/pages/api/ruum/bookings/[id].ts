import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export const GET: APIRoute = async ({ params }) => {
  const db = (env as { DB?: D1Database }).DB;
  if (!db) return json({ error: "Booking service unavailable" }, 503);
  const id = (params.id ?? "").trim().toLowerCase();
  if (!/^[0-9a-f-]{36}$/.test(id)) return json({ error: "Booking not found" }, 404);

  const booking = await db
    .prepare(
      `SELECT id, exhibition_id AS exhibitionId, exhibition_title AS exhibitionTitle,
              visit_date AS visitDate, guests, status, created_at AS createdAt
       FROM ruum_bookings WHERE id = ? LIMIT 1`,
    )
    .bind(id)
    .first();

  return booking ? json({ booking }) : json({ error: "Booking not found" }, 404);
};
