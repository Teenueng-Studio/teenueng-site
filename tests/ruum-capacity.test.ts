import { Database } from "bun:sqlite";
import { describe, expect, test } from "bun:test";
import { CONDITIONAL_BOOKING_INSERT_SQL, canReserve, seatsLeft } from "../src/utils/ruum-capacity";

function setup() {
	const db = new Database(":memory:");
	db.exec(`
		CREATE TABLE ruum_sessions (
			id TEXT PRIMARY KEY,
			workshop_id TEXT NOT NULL,
			starts_at TEXT NOT NULL,
			ends_at TEXT NOT NULL,
			capacity INTEGER NOT NULL
		);
		CREATE TABLE ruum_bookings (
			id TEXT PRIMARY KEY,
			workshop_id TEXT NOT NULL,
			workshop_title TEXT NOT NULL,
			session_id TEXT,
			name TEXT NOT NULL,
			email TEXT NOT NULL,
			visit_date TEXT NOT NULL,
			guests INTEGER NOT NULL,
			note TEXT NOT NULL DEFAULT '',
			status TEXT NOT NULL,
			created_at TEXT NOT NULL,
			price_thb INTEGER
		);
		INSERT INTO ruum_sessions VALUES ('s1', 'hand-built-ceramics', '2027-01-17T10:00:00+07:00', '2027-01-17T13:00:00+07:00', 2);
	`);
	return db;
}

function book(db: Database, id: string, guests: number) {
	return db
		.prepare(CONDITIONAL_BOOKING_INSERT_SQL)
		.run(
			id,
			"hand-built-ceramics",
			"Hand-Built Ceramics",
			"s1",
			"Guest",
			`${id}@example.com`,
			"2027-01-17T10:00:00+07:00",
			guests,
			"",
			"2026-12-30T00:00:00.000Z",
			1850,
			"s1",
			"hand-built-ceramics",
			guests,
		);
}

describe("session capacity", () => {
	test("computes seats left", () => {
		expect(seatsLeft(2, 0)).toBe(2);
		expect(seatsLeft(2, 2)).toBe(0);
		expect(canReserve(2, 1, 1)).toBe(true);
		expect(canReserve(2, 1, 2)).toBe(false);
	});

	test("rejects a booking that would exceed capacity", () => {
		const db = setup();
		expect(book(db, "one", 2).changes).toBe(1);
		expect(book(db, "two", 1).changes).toBe(0);
		const taken = db.prepare("SELECT COALESCE(SUM(guests),0) AS taken FROM ruum_bookings WHERE status = 'confirmed'").get() as { taken: number };
		expect(taken.taken).toBe(2);
	});

	test("releases seats after cancellation", () => {
		const db = setup();
		expect(book(db, "one", 2).changes).toBe(1);
		db.prepare("UPDATE ruum_bookings SET status = 'cancelled' WHERE id = 'one'").run();
		expect(book(db, "two", 2).changes).toBe(1);
	});
});
