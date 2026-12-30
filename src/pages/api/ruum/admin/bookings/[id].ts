import type { APIRoute } from "astro";
import { adminDb, adminIpHash, hasAdminAccess, recordSecurityEvent } from "../../../../../utils/ruum-admin";

const STATUSES = new Set(["confirmed", "attended", "checked-in", "cancelled"]);

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export const PATCH: APIRoute = async ({ request, params }) => {
  if (!(await hasAdminAccess(request))) return json({ error: "Unauthorized" }, 401);
  const db = adminDb();
  if (!db) return json({ error: "Booking service unavailable" }, 503);

  const id = (params.id ?? "").trim().toLowerCase();
  if (!/^[0-9a-f-]{36}$/.test(id)) return json({ error: "Booking not found" }, 404);

  let status = "";
  try {
    const body = (await request.json()) as { status?: unknown };
    status = typeof body.status === "string" ? body.status : "";
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  if (!STATUSES.has(status)) return json({ error: "Invalid status" }, 400);
  const nextStatus = status === "checked-in" ? "attended" : status;

  const result = await db
    .prepare("UPDATE ruum_bookings SET status = ?, cancelled_at = CASE WHEN ? = 'cancelled' THEN ? ELSE cancelled_at END WHERE id = ?")
    .bind(nextStatus, nextStatus, new Date().toISOString(), id)
    .run();
  if (!result.success) return json({ error: "Could not update booking" }, 500);
  await recordSecurityEvent(db, "booking-status", await adminIpHash(request), JSON.stringify({ id, status: nextStatus }));
  return json({ ok: true, status: nextStatus });
};
