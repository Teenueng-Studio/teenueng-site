import { describe, expect, test } from "bun:test";
import {
	buildReceiptEmail,
	receiptEmailPayload,
	resolveBookingFrom,
	resolveReplyTo,
} from "../src/utils/ruum-email-message";

const booking = {
	id: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
	workshopTitle: "Hand-Built Ceramics",
	visitDate: "2027-01-10T10:00:00+07:00",
	sessionEndsAt: "2027-01-10T13:00:00+07:00",
	guests: 2,
	name: "Mali",
	email: "mali@example.com",
	status: "confirmed",
	priceTHB: 1850,
	receiptUrl: "https://ruum.teenueng.com/receipt?id=aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee&email=mali@example.com",
};

describe("receipt email", () => {
	test("builds matching plain text and HTML with transactional wording", () => {
		const message = buildReceiptEmail(booking, { from: "RUUM <bookings@teenueng.com>" });
		expect(message.subject).toBe("RUUM booking confirmed: Hand-Built Ceramics");
		expect(message.html).toContain("Your workshop booking is confirmed.");
		expect(message.text).toContain("Your workshop booking is confirmed.");
		expect(message.text).toContain("Workshop: Hand-Built Ceramics");
		expect(message.text).toContain("Guests: 2 guests");
		expect(message.text).toContain("Reference: AAAAAAAA");
		expect(message.text).toContain("Receipt: https://ruum.teenueng.com/receipt?");
		expect(message.html).toContain("View your receipt");
		expect(message.subject.toLowerCase()).not.toContain("free");
		expect(message.html.toLowerCase()).not.toContain("unsubscribe");
	});

	test("includes reply_to only when configured", () => {
		const without = receiptEmailPayload(buildReceiptEmail(booking, { from: "RUUM <bookings@teenueng.com>" }));
		expect(without.reply_to).toBeUndefined();
		expect(without.text).toBeTruthy();
		expect(without.html).toBeTruthy();

		const withReply = receiptEmailPayload(
			buildReceiptEmail(booking, {
				from: "RUUM <bookings@teenueng.com>",
				replyTo: resolveReplyTo("hello@teenueng.com"),
			}),
		);
		expect(withReply.reply_to).toBe("hello@teenueng.com");
	});

	test("fails clearly when the production sender is missing", () => {
		expect(() => resolveBookingFrom("", true)).toThrow("RUUM_BOOKINGS_FROM is required in production");
		expect(() => resolveBookingFrom(undefined, true)).toThrow("RUUM_BOOKINGS_FROM is required in production");
	});

	test("rejects the Resend onboarding sender", () => {
		expect(() => resolveBookingFrom("RUUM <onboarding@resend.dev>", true)).toThrow(
			"RUUM_BOOKINGS_FROM must not use the Resend onboarding sender",
		);
	});
});
