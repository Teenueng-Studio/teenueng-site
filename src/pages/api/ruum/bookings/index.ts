import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { getRuumWorkshops } from "../../../../teenueng/ruum-workshops";
import { getRuumSession } from "../../../../teenueng/ruum-sessions";
import { CONDITIONAL_BOOKING_INSERT_SQL } from "../../../../utils/ruum-capacity";
import { sendReceiptEmail } from "../../../../utils/ruum-email";
import { isValidEmail, normalizeEmail } from "../../../../utils/ruum-bookings";

interface BookingBody {
	workshopId?: unknown;
	sessionId?: unknown;
	name?: unknown;
	email?: unknown;
	guests?: unknown;
	note?: unknown;
	website?: unknown;
}

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
	});

const text = (value: unknown, max: number) =>
	typeof value === "string" ? value.trim().slice(0, max) : "";

function receiptPageUrl(request: Request, id: string, email: string): string {
	const url = new URL(request.url);
	const origin = url.hostname === "ruum.teenueng.com" ? "https://ruum.teenueng.com" : url.origin;
	const receipt = new URL("/receipt", origin);
	receipt.searchParams.set("id", id);
	receipt.searchParams.set("email", email);
	return receipt.toString();
}

export const POST: APIRoute = async ({ request }) => {
	const db = (env as { DB?: D1Database }).DB;
	if (!db) return json({ error: "Booking service unavailable" }, 503);

	let body: BookingBody;
	try {
		body = (await request.json()) as BookingBody;
	} catch {
		return json({ error: "Invalid request" }, 400);
	}

	if (text(body.website, 200)) {
		return json({ booking: { id: crypto.randomUUID() } }, 201);
	}

	const workshop = (await getRuumWorkshops()).find((entry) => entry.id === text(body.workshopId, 60));
	const sessionId = text(body.sessionId, 80);
	const name = text(body.name, 80);
	const email = normalizeEmail(text(body.email, 160));
	const note = text(body.note, 500);
	const guests = Math.max(1, Math.min(10, Number.parseInt(String(body.guests ?? "1"), 10) || 1));

	if (!workshop) return json({ error: "Workshop not found" }, 404);
	if (name.length < 2) return json({ error: "Please enter your name" }, 400);
	if (!isValidEmail(email)) return json({ error: "Please enter a valid email" }, 400);
	if (!sessionId) return json({ error: "Please choose a session" }, 400);

	const session = await getRuumSession(sessionId);
	if (!session || session.workshopId !== workshop.id) {
		return json({ error: "Please choose an available session" }, 400);
	}
	if (session.started) return json({ error: "This session has already started" }, 409);
	if (guests > session.capacity) {
		return json({ error: "That party is larger than this session's capacity" }, 409);
	}

	const id = crypto.randomUUID();
	const createdAt = new Date().toISOString();
	const insert = await db
		.prepare(CONDITIONAL_BOOKING_INSERT_SQL)
		.bind(
			id,
			workshop.id,
			workshop.title,
			session.id,
			name,
			email,
			session.startsAt,
			guests,
			note,
			createdAt,
			workshop.priceTHB,
			session.id,
			workshop.id,
			guests,
		)
		.run();

	if (!insert.success || (insert.meta?.changes ?? 0) < 1) {
		return json({ error: "This session does not have enough seats left" }, 409);
	}

	let emailSent = false;
	let emailError: string | undefined;
	try {
		emailSent = await sendReceiptEmail({
			id,
			workshopTitle: workshop.title,
			visitDate: session.startsAt,
			sessionEndsAt: session.endsAt,
			guests,
			name,
			email,
			note,
			status: "confirmed",
			createdAt,
			priceTHB: workshop.priceTHB,
			receiptUrl: receiptPageUrl(request, id, email),
		});
	} catch (error) {
		emailError = error instanceof Error ? error.message : "Could not send receipt email";
		console.error("Could not send RUUM receipt email", error);
	}

	return json(
		{
			booking: {
				id,
				workshopId: workshop.id,
				workshopTitle: workshop.title,
				sessionId: session.id,
				visitDate: session.startsAt,
				sessionEndsAt: session.endsAt,
				guests,
				status: "confirmed",
				createdAt,
				priceTHB: workshop.priceTHB,
			},
			emailSent,
			emailError,
		},
		201,
	);
};
