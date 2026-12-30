import { env } from "cloudflare:workers";
import { createReceiptPdf, receiptFileName, type RuumReceiptBooking } from "./ruum-receipt";
import {
	buildReceiptEmail,
	receiptEmailPayload,
	resolveBookingFrom,
	resolveReplyTo,
	type EmailEnv,
} from "./ruum-email-message";

export {
	buildReceiptEmail,
	receiptEmailPayload,
	resolveBookingFrom,
	resolveReplyTo,
	type EmailEnv,
	type ReceiptEmailMessage,
} from "./ruum-email-message";

function toBase64(bytes: Uint8Array): string {
	let binary = "";
	const chunk = 0x8000;
	for (let offset = 0; offset < bytes.length; offset += chunk) {
		binary += String.fromCharCode(...bytes.subarray(offset, offset + chunk));
	}
	return btoa(binary);
}

export function isProductionEmailRuntime(): boolean {
	return Boolean(import.meta.env.PROD);
}

export async function sendReceiptEmail(
	booking: RuumReceiptBooking,
	options: {
		env?: EmailEnv;
		fetchImpl?: typeof fetch;
		production?: boolean;
		attachPdf?: boolean;
	} = {},
): Promise<boolean> {
	const runtimeEnv = options.env ?? (env as EmailEnv);
	const key = runtimeEnv.RESEND_API_KEY?.trim();
	if (!key) return false;

	const production = options.production ?? isProductionEmailRuntime();
	const from = resolveBookingFrom(runtimeEnv.RUUM_BOOKINGS_FROM, production);
	const replyTo = resolveReplyTo(runtimeEnv.RUUM_BOOKINGS_REPLY_TO);
	const message = buildReceiptEmail(booking, { from, replyTo });
	const payload = receiptEmailPayload(message);

	if (options.attachPdf !== false) {
		const pdf = await createReceiptPdf(booking);
		payload.attachments = [
			{
				filename: receiptFileName(booking.id),
				content: toBase64(pdf),
			},
		];
	}

	const fetchImpl = options.fetchImpl ?? fetch;
	const response = await fetchImpl("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			authorization: `Bearer ${key}`,
			"content-type": "application/json",
		},
		body: JSON.stringify(payload),
	});
	if (!response.ok) {
		throw new Error(`Receipt email failed with status ${response.status}`);
	}
	return true;
}
