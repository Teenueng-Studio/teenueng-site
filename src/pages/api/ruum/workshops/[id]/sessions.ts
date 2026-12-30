import type { APIRoute } from "astro";
import { getRuumWorkshop } from "../../../../../teenueng/ruum-workshops";
import { getRuumSessions } from "../../../../../teenueng/ruum-sessions";

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
	});

export const GET: APIRoute = async ({ params }) => {
	const workshop = await getRuumWorkshop(params.id ?? "");
	if (!workshop) return json({ error: "Workshop not found" }, 404);
	const sessions = await getRuumSessions(workshop.id);
	return json({
		workshopId: workshop.id,
		sessions: sessions.map((session) => ({
			id: session.id,
			startsAt: session.startsAt,
			endsAt: session.endsAt,
			capacity: session.capacity,
			seatsTaken: session.seatsTaken,
			seatsLeft: session.seatsLeft,
			soldOut: session.soldOut,
			started: session.started,
			sample: session.sample,
		})),
	});
};
