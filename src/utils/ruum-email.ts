import { env } from "cloudflare:workers";
import { createReceiptPdf, receiptFileName, receiptReference, receiptVisitLabel, type RuumReceiptBooking } from "./ruum-receipt";

interface EmailEnv {
	RESEND_API_KEY?: string;
	RUUM_BOOKINGS_FROM?: string;
}

const escapeHtml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

function toBase64(bytes: Uint8Array): string {
	let binary = "";
	const chunk = 0x8000;
	for (let offset = 0; offset < bytes.length; offset += chunk) {
		binary += String.fromCharCode(...bytes.subarray(offset, offset + chunk));
	}
	return btoa(binary);
}

export async function sendReceiptEmail(booking: RuumReceiptBooking): Promise<boolean> {
	const key = (env as EmailEnv).RESEND_API_KEY;
	if (!key) return false;
	const from = (env as EmailEnv).RUUM_BOOKINGS_FROM ?? "RUUM <onboarding@resend.dev>";
	const pdf = await createReceiptPdf(booking);
	const reference = receiptReference(booking.id);
	const html = `
		<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#171717">
			<p style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#777">RUUM</p>
			<h1 style="font-size:32px;line-height:1;margin:24px 0 8px">${escapeHtml(booking.exhibitionTitle)}</h1>
			<p style="color:#666;margin:0 0 24px">${escapeHtml(receiptVisitLabel(booking.visitDate))} · ${booking.guests} ${booking.guests === 1 ? "guest" : "guests"}</p>
			<p>Hi ${escapeHtml(booking.name)},</p>
			<p>Your visit is confirmed. Your receipt is attached as a PDF.</p>
			<table style="width:100%;border-collapse:collapse;margin:24px 0">
				<tr><td style="padding:8px 0;color:#777;font-size:11px;text-transform:uppercase">Reference</td><td style="padding:8px 0;text-align:right;font-weight:700">${reference}</td></tr>
				<tr><td style="padding:8px 0;color:#777;font-size:11px;text-transform:uppercase">Visit</td><td style="padding:8px 0;text-align:right">${escapeHtml(receiptVisitLabel(booking.visitDate))}</td></tr>
				<tr><td style="padding:8px 0;color:#777;font-size:11px;text-transform:uppercase">Guests</td><td style="padding:8px 0;text-align:right">${booking.guests}</td></tr>
			</table>
			<p style="color:#777;font-size:12px">You can also download the receipt any time from your bookings page.</p>
		</div>`;
	const response = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			authorization: `Bearer ${key}`,
			"content-type": "application/json",
		},
		body: JSON.stringify({
			from,
			to: booking.email,
			subject: `Your RUUM booking — ${booking.exhibitionTitle}`,
			html,
			attachments: [
				{
					filename: receiptFileName(booking.id),
					content: toBase64(pdf),
				},
			],
		}),
	});
	return response.ok;
}
