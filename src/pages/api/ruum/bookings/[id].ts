import type { APIRoute } from "astro";
import {
	bookingToPublic,
	cancelOwnedRuumBooking,
	findOwnedRuumBooking,
	isValidEmail,
	normalizeEmail,
} from "../../../../utils/ruum-bookings";

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
	});

function emailFrom(request: Request, bodyEmail?: unknown): string {
	const url = new URL(request.url);
	const queryEmail = url.searchParams.get("email") ?? "";
	const headerEmail = request.headers.get("x-ruum-email") ?? "";
	const value = typeof bodyEmail === "string" && bodyEmail.trim() ? bodyEmail : queryEmail || headerEmail;
	return normalizeEmail(value);
}

export const GET: APIRoute = async ({ params, request }) => {
	const email = emailFrom(request);
	if (!isValidEmail(email)) return json({ error: "Email is required to view this booking" }, 400);
	const booking = await findOwnedRuumBooking(params.id ?? "", email);
	return booking ? json({ booking: bookingToPublic(booking) }) : json({ error: "Booking not found" }, 404);
};

export const POST: APIRoute = async ({ params, request }) => {
	let body: { email?: unknown; action?: unknown } = {};
	try {
		body = (await request.json()) as { email?: unknown; action?: unknown };
	} catch {
		return json({ error: "Invalid request" }, 400);
	}
	if (body.action !== "cancel") return json({ error: "Unsupported action" }, 400);
	const email = emailFrom(request, body.email);
	if (!isValidEmail(email)) return json({ error: "Email is required to cancel this booking" }, 400);
	const result = await cancelOwnedRuumBooking(params.id ?? "", email);
	if ("error" in result) return json({ error: result.error }, result.status);
	return json({ booking: bookingToPublic(result.booking) });
};
