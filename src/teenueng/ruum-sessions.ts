import { env } from "cloudflare:workers";
import { ruumSampleSessions } from "./ruum-sample-sessions";
import { ruumSessionHasStarted } from "./ruum-time";
import { SEATS_TAKEN_SQL, seatsLeft } from "../utils/ruum-capacity";

export interface RuumSession {
	id: string;
	workshopId: string;
	startsAt: string;
	endsAt: string;
	capacity: number;
	sample: boolean;
}

export interface RuumSessionView extends RuumSession {
	seatsTaken: number;
	seatsLeft: number;
	soldOut: boolean;
	started: boolean;
}

type SessionRow = {
	id: string;
	workshopId: string;
	startsAt: string;
	endsAt: string;
	capacity: number;
	sample: number;
};

function db(): D1Database | null {
	return (env as { DB?: D1Database }).DB ?? null;
}

function toSession(row: SessionRow): RuumSession {
	return {
		id: row.id,
		workshopId: row.workshopId,
		startsAt: row.startsAt,
		endsAt: row.endsAt,
		capacity: row.capacity,
		sample: Boolean(row.sample),
	};
}

async function takenFor(database: D1Database, sessionId: string): Promise<number> {
	const row = await database.prepare(SEATS_TAKEN_SQL).bind(sessionId).first<{ taken: number }>();
	return Number(row?.taken ?? 0);
}

async function withAvailability(session: RuumSession, database: D1Database | null): Promise<RuumSessionView> {
	const seatsTaken = database ? await takenFor(database, session.id) : 0;
	const left = seatsLeft(session.capacity, seatsTaken);
	return {
		...session,
		seatsTaken,
		seatsLeft: left,
		soldOut: left <= 0,
		started: ruumSessionHasStarted(session.startsAt),
	};
}

async function loadFromDb(workshopId?: string): Promise<RuumSession[] | null> {
	const database = db();
	if (!database) return null;
	try {
		const query = workshopId
			? `SELECT id, workshop_id AS workshopId, starts_at AS startsAt, ends_at AS endsAt, capacity, sample
			   FROM ruum_sessions WHERE workshop_id = ? ORDER BY starts_at ASC`
			: `SELECT id, workshop_id AS workshopId, starts_at AS startsAt, ends_at AS endsAt, capacity, sample
			   FROM ruum_sessions ORDER BY starts_at ASC`;
		const result = workshopId
			? await database.prepare(query).bind(workshopId).all<SessionRow>()
			: await database.prepare(query).all<SessionRow>();
		return (result.results ?? []).map(toSession);
	} catch {
		return null;
	}
}

export async function getRuumSessions(workshopId: string): Promise<RuumSessionView[]> {
	const stored = await loadFromDb(workshopId);
	const sessions = stored && stored.length > 0 ? stored : ruumSampleSessions.filter((session) => session.workshopId === workshopId);
	const database = stored && stored.length > 0 ? db() : null;
	const views = await Promise.all(sessions.map((session) => withAvailability(session, database)));
	return views.sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export async function getUpcomingRuumSessions(workshopId: string): Promise<RuumSessionView[]> {
	return (await getRuumSessions(workshopId)).filter((session) => !session.started);
}

export async function getRuumSession(id: string): Promise<RuumSessionView | null> {
	const database = db();
	if (database) {
		try {
			const row = await database
				.prepare(
					`SELECT id, workshop_id AS workshopId, starts_at AS startsAt, ends_at AS endsAt, capacity, sample
					 FROM ruum_sessions WHERE id = ? LIMIT 1`,
				)
				.bind(id)
				.first<SessionRow>();
			if (row) return withAvailability(toSession(row), database);
		} catch {
			// Fall through to sample sessions when the table is not migrated yet.
		}
	}
	const sample = ruumSampleSessions.find((session) => session.id === id);
	return sample ? withAvailability(sample, null) : null;
}

export async function getNextRuumSession(workshopId: string): Promise<RuumSessionView | null> {
	const upcoming = await getUpcomingRuumSessions(workshopId);
	return upcoming[0] ?? null;
}

export async function listRuumSessions(): Promise<RuumSessionView[]> {
	const stored = await loadFromDb();
	const sessions = stored && stored.length > 0 ? stored : ruumSampleSessions;
	const database = stored && stored.length > 0 ? db() : null;
	return Promise.all(sessions.map((session) => withAvailability(session, database)));
}
