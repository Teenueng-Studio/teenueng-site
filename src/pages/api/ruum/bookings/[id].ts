import type { APIRoute } from "astro";
import { findRuumBooking } from "../../../../utils/ruum-bookings";

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
	});

export const GET: APIRoute = async ({ params }) => {
	const booking = await findRuumBooking(params.id ?? "");
	return booking ? json({ booking }) : json({ error: "Booking not found" }, 404);
};
