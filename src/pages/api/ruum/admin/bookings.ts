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
	const url = new URL(request.url);
	const workshopId = url.searchParams.get("workshopId")?.trim() ?? "";
	const sessionId = url.searchParams.get("sessionId")?.trim() ?? "";
	const clauses = ["1=1"];
	const binds: string[] = [];
	if (workshopId) {
		clauses.push("b.workshop_id = ?");
		binds.push(workshopId);
	}
	if (sessionId) {
		clauses.push("b.session_id = ?");
		binds.push(sessionId);
	}
	const result = await db
		.prepare(
			`SELECT b.id, b.workshop_id AS workshopId, b.workshop_title AS workshopTitle,
			        b.session_id AS sessionId, b.name, b.email, b.visit_date AS visitDate,
			        b.guests, b.note, b.status, b.created_at AS createdAt
			 FROM ruum_bookings b
			 WHERE ${clauses.join(" AND ")}
			 ORDER BY b.created_at DESC`,
		)
		.bind(...binds)
		.all();
	return json({ bookings: result.results ?? [] });
};
