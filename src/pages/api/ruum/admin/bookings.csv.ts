import type { APIRoute } from "astro";
import { adminDb, hasAdminAccess } from "../../../../utils/ruum-admin";

function csvCell(value: unknown): string {
	return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

export const GET: APIRoute = async ({ request }) => {
	if (!(await hasAdminAccess(request))) {
		return new Response(JSON.stringify({ error: "Unauthorized" }), {
			status: 401,
			headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
		});
	}
	const db = adminDb();
	if (!db) {
		return new Response(JSON.stringify({ error: "Booking service unavailable" }), {
			status: 503,
			headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
		});
	}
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
			`SELECT b.id, b.workshop_id, b.workshop_title, b.session_id, b.visit_date, b.name, b.email,
			        b.guests, b.status, b.note, b.created_at
			 FROM ruum_bookings b
			 WHERE ${clauses.join(" AND ")}
			 ORDER BY b.visit_date ASC, b.created_at ASC`,
		)
		.bind(...binds)
		.all<Record<string, unknown>>();
	const header = ["id", "workshop_id", "workshop_title", "session_id", "session", "name", "email", "guests", "status", "note", "created_at"];
	const lines = [
		header.join(","),
		...(result.results ?? []).map((row) =>
			[
				row.id,
				row.workshop_id,
				row.workshop_title,
				row.session_id,
				row.visit_date,
				row.name,
				row.email,
				row.guests,
				row.status === "checked-in" ? "attended" : row.status,
				row.note,
				row.created_at,
			]
				.map(csvCell)
				.join(","),
		),
	];
	return new Response(lines.join("\n"), {
		headers: {
			"content-type": "text/csv; charset=utf-8",
			"content-disposition": 'attachment; filename="ruum-attendees.csv"',
			"cache-control": "no-store",
		},
	});
};
