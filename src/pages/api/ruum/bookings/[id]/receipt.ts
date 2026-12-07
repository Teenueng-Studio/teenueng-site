import type { APIRoute } from "astro";
import { createReceiptPdf, receiptFileName } from "../../../../../utils/ruum-receipt";
import { findRuumBooking } from "../../../../../utils/ruum-bookings";

const notFound = () =>
	new Response(JSON.stringify({ error: "Booking not found" }), {
		status: 404,
		headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
	});

export const GET: APIRoute = async ({ params }) => {
	const booking = await findRuumBooking(params.id ?? "");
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
