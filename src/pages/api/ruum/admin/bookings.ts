import type { APIRoute } from "astro";
import { adminDb, hasAdminAccess } from "../../../../utils/ruum-admin";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export const GET: APIRoute = async ({ request }) => {
  if (!(await hasAdminAccess(request))) return json({ error: "Unauthorized" }, 401);
  const db = adminDb();
  if (!db) return json({ error: "Booking service unavailable" }, 503);
  const result = await db
    .prepare(
      `SELECT id, exhibition_id AS exhibitionId, exhibition_title AS exhibitionTitle,
              name, email, visit_date AS visitDate, guests, note, status, created_at AS createdAt
       FROM ruum_bookings ORDER BY created_at DESC`,
    )
    .all();
  return json({ bookings: result.results ?? [] });
};
