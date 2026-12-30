import {
	receiptPriceLabel,
	receiptReference,
	receiptVisitLabel,
	type RuumReceiptBooking,
} from "./ruum-receipt";

export interface EmailEnv {
	RESEND_API_KEY?: string;
	RUUM_BOOKINGS_FROM?: string;
	RUUM_BOOKINGS_REPLY_TO?: string;
}

export interface ReceiptEmailMessage {
	from: string;
	to: string;
	subject: string;
	html: string;
	text: string;
	replyTo?: string;
}

const escapeHtml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

export function resolveBookingFrom(from: string | undefined, production: boolean): string {
	const value = from?.trim() ?? "";
	if (!value) {
		if (production) {
			throw new Error("RUUM_BOOKINGS_FROM is required in production");
		}
		throw new Error("RUUM_BOOKINGS_FROM is not set");
	}
	if (/onboarding@resend\.dev/i.test(value)) {
		throw new Error("RUUM_BOOKINGS_FROM must not use the Resend onboarding sender");
	}
	return value;
}

export function resolveReplyTo(replyTo: string | undefined): string | undefined {
	const value = replyTo?.trim() ?? "";
	return value || undefined;
}

export function buildReceiptEmail(
	booking: RuumReceiptBooking,
	options: { from: string; replyTo?: string },
): ReceiptEmailMessage {
	const reference = receiptReference(booking.id);
	const session = receiptVisitLabel(booking.visitDate, booking.sessionEndsAt);
	const guests = `${booking.guests} ${booking.guests === 1 ? "guest" : "guests"}`;
	const price = receiptPriceLabel(booking.priceTHB, booking.guests);
	const receiptUrl = booking.receiptUrl?.trim() || "";
	const subject = `RUUM booking confirmed: ${booking.workshopTitle}`;

	const textLines = [
		"RUUM booking confirmed",
		"",
		`Hello ${booking.name},`,
		"",
		"Your workshop booking is confirmed.",
		"",
		`Workshop: ${booking.workshopTitle}`,
		`Session: ${session}`,
		`Guests: ${guests}`,
		`Price: ${price}`,
		`Reference: ${reference}`,
		`Booking ID: ${booking.id}`,
	];
	if (receiptUrl) textLines.push(`Receipt: ${receiptUrl}`);
	textLines.push("", "A PDF receipt is attached.", "This message was sent because a booking was made with this email address.");

	const html = `<!doctype html>
<html lang="en">
<body style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#171717">
	<p>RUUM booking confirmed</p>
	<p>Hello ${escapeHtml(booking.name)},</p>
	<p>Your workshop booking is confirmed.</p>
	<table style="width:100%;border-collapse:collapse;margin:24px 0">
		<tr><td style="padding:8px 0">Workshop</td><td style="padding:8px 0;text-align:right">${escapeHtml(booking.workshopTitle)}</td></tr>
		<tr><td style="padding:8px 0">Session</td><td style="padding:8px 0;text-align:right">${escapeHtml(session)}</td></tr>
		<tr><td style="padding:8px 0">Guests</td><td style="padding:8px 0;text-align:right">${escapeHtml(guests)}</td></tr>
		<tr><td style="padding:8px 0">Price</td><td style="padding:8px 0;text-align:right">${escapeHtml(price)}</td></tr>
		<tr><td style="padding:8px 0">Reference</td><td style="padding:8px 0;text-align:right">${reference}</td></tr>
	</table>
	${receiptUrl ? `<p><a href="${escapeHtml(receiptUrl)}">View your receipt</a></p>` : ""}
	<p>A PDF receipt is attached.</p>
	<p>This message was sent because a booking was made with this email address.</p>
</body>
</html>`;

	return {
		from: options.from,
		to: booking.email,
		subject,
		html,
		text: textLines.join("\n"),
		replyTo: options.replyTo,
	};
}

export function receiptEmailPayload(message: ReceiptEmailMessage): Record<string, unknown> {
	const payload: Record<string, unknown> = {
		from: message.from,
		to: message.to,
		subject: message.subject,
		html: message.html,
		text: message.text,
	};
	if (message.replyTo) payload.reply_to = message.replyTo;
	return payload;
}
