const ICT = "Asia/Bangkok";

export function parseRuumInstant(value: string): Date | null {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? null : date;
}

export function formatRuumSessionRange(startsAt: string, endsAt?: string | null): string {
	const start = parseRuumInstant(startsAt);
	if (!start) return startsAt;
	const date = new Intl.DateTimeFormat("en-GB", {
		weekday: "short",
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: ICT,
	}).format(start);
	const startTime = new Intl.DateTimeFormat("en-GB", {
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23",
		timeZone: ICT,
	}).format(start);
	if (!endsAt) return `${date} · ${startTime} ICT`;
	const end = parseRuumInstant(endsAt);
	if (!end) return `${date} · ${startTime} ICT`;
	const endTime = new Intl.DateTimeFormat("en-GB", {
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23",
		timeZone: ICT,
	}).format(end);
	return `${date} · ${startTime}–${endTime} ICT`;
}

export function ruumSessionHasStarted(startsAt: string, now = new Date()): boolean {
	const start = parseRuumInstant(startsAt);
	return !start || start.getTime() <= now.getTime();
}
