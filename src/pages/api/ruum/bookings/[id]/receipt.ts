import type { APIRoute } from "astro";
import { createReceiptPdf, receiptFileName } from "../../../../../utils/ruum-receipt";
import { findOwnedRuumBooking, isValidEmail, normalizeEmail } from "../../../../../utils/ruum-bookings";

const notFound = () =>
	new Response(JSON.stringify({ error: "Booking not found" }), {
		status: 404,
		headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
	});

export const GET: APIRoute = async ({ params, request }) => {
	const email = normalizeEmail(new URL(request.url).searchParams.get("email") ?? "");
	if (!isValidEmail(email)) {
		return new Response(JSON.stringify({ error: "Email is required to download this receipt" }), {
			status: 400,
			headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
		});
	}
	const booking = await findOwnedRuumBooking(params.id ?? "", email);
	if (!booking) return notFound();
	const pdf = await createReceiptPdf(booking);
	const fileName = receiptFileName(booking.id);
	return new Response(pdf as unknown as BodyInit, {
		headers: {
			"content-type": "application/pdf",
			"content-disposition": `attachment; filename="${fileName}"`,
			"cache-control": "no-store",
		},
	});
};
