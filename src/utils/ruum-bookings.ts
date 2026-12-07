import { env } from "cloudflare:workers";

export interface RuumBookingRecord {
	id: string;
	exhibitionId: string;
	exhibitionTitle: string;
	visitDate: string;
	guests: number;
	name: string;
	email: string;
	note: string;
	status: string;
	createdAt: string;
}

export function normalizeBookingRef(value: string): string {
	return value.trim().toLowerCase();
}

export function isValidBookingRef(value: string): boolean {
	return /^[0-9a-f-]{8,36}$/.test(value);
}

export async function findRuumBooking(value: string): Promise<RuumBookingRecord | null> {
	const db = (env as { DB?: D1Database }).DB;
	if (!db) return null;
	const id = normalizeBookingRef(value);
	if (!isValidBookingRef(id)) return null;
	const query =
		id.length === 36
			? `SELECT id, exhibition_id AS exhibitionId, exhibition_title AS exhibitionTitle,
			          visit_date AS visitDate, guests, name, email, note, status, created_at AS createdAt
			   FROM ruum_bookings WHERE id = ? LIMIT 1`
			: `SELECT id, exhibition_id AS exhibitionId, exhibition_title AS exhibitionTitle,
			          visit_date AS visitDate, guests, name, email, note, status, created_at AS createdAt
			   FROM ruum_bookings WHERE id LIKE ? || '%' ORDER BY created_at DESC LIMIT 1`;
	const result = await db.prepare(query).bind(id).first<RuumBookingRecord>();
	return result ?? null;
}
