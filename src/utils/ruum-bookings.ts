import { env } from "cloudflare:workers";
import {
	isValidBookingRef,
	normalizeBookingRef,
	normalizeEmail,
	publicBookingStatus,
} from "./ruum-booking-access";

export {
	isValidBookingRef,
	isValidEmail,
	normalizeBookingRef,
	normalizeEmail,
	publicBookingStatus,
} from "./ruum-booking-access";

export interface RuumBookingRecord {
	id: string;
	workshopId: string;
	workshopTitle: string;
	sessionId: string | null;
	visitDate: string;
	sessionEndsAt: string | null;
	guests: number;
	name: string;
	email: string;
	note: string;
	status: string;
	createdAt: string;
	priceTHB: number | null;
	cancelledAt: string | null;
}

const BOOKING_SELECT = `
SELECT b.id, b.workshop_id AS workshopId, b.workshop_title AS workshopTitle,
       b.session_id AS sessionId, b.visit_date AS visitDate, s.ends_at AS sessionEndsAt,
       b.guests, b.name, b.email, b.note, b.status, b.created_at AS createdAt,
       b.price_thb AS priceTHB, b.cancelled_at AS cancelledAt
FROM ruum_bookings b
LEFT JOIN ruum_sessions s ON s.id = b.session_id
`;

function db(): D1Database | null {
	return (env as { DB?: D1Database }).DB ?? null;
}

export async function findRuumBooking(value: string): Promise<RuumBookingRecord | null> {
	const database = db();
	if (!database) return null;
	const id = normalizeBookingRef(value);
	if (!isValidBookingRef(id)) return null;
	const query =
		id.length === 36
			? `${BOOKING_SELECT} WHERE b.id = ? LIMIT 1`
			: `${BOOKING_SELECT} WHERE b.id LIKE ? || '%' ORDER BY b.created_at DESC LIMIT 2`;
	if (id.length === 36) {
		return (await database.prepare(query).bind(id).first<RuumBookingRecord>()) ?? null;
	}
	const result = await database.prepare(query).bind(id).all<RuumBookingRecord>();
	const rows = result.results ?? [];
	return rows.length === 1 ? rows[0] : null;
}

export async function findOwnedRuumBooking(ref: string, email: string): Promise<RuumBookingRecord | null> {
	const booking = await findRuumBooking(ref);
	if (!booking) return null;
	if (normalizeEmail(booking.email) !== normalizeEmail(email)) return null;
	return { ...booking, status: publicBookingStatus(booking.status) };
}

export async function cancelOwnedRuumBooking(
	ref: string,
	email: string,
): Promise<{ booking: RuumBookingRecord } | { error: string; status: number }> {
	const database = db();
	if (!database) return { error: "Booking service unavailable", status: 503 };
	const booking = await findOwnedRuumBooking(ref, email);
	if (!booking) return { error: "Booking not found", status: 404 };
	if (booking.status === "cancelled") return { booking };
	if (booking.status !== "confirmed") {
		return { error: "This booking can no longer be cancelled online", status: 409 };
	}
	const cancelledAt = new Date().toISOString();
	const result = await database
		.prepare(
			`UPDATE ruum_bookings
			 SET status = 'cancelled', cancelled_at = ?
			 WHERE id = ? AND lower(email) = ? AND status = 'confirmed'`,
		)
		.bind(cancelledAt, booking.id, normalizeEmail(email))
		.run();
	if (!result.success || (result.meta?.changes ?? 0) < 1) {
		return { error: "Could not cancel this booking", status: 409 };
	}
	return {
		booking: { ...booking, status: "cancelled", cancelledAt },
	};
}

export function bookingToPublic(booking: RuumBookingRecord) {
	return {
		id: booking.id,
		workshopId: booking.workshopId,
		workshopTitle: booking.workshopTitle,
		sessionId: booking.sessionId,
		visitDate: booking.visitDate,
		sessionEndsAt: booking.sessionEndsAt,
		guests: booking.guests,
		name: booking.name,
		email: booking.email,
		note: booking.note,
		status: publicBookingStatus(booking.status),
		createdAt: booking.createdAt,
		priceTHB: booking.priceTHB,
		cancelledAt: booking.cancelledAt,
	};
}
