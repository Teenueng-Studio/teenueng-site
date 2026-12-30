import type { RuumSession } from "./ruum-sessions";

/**
 * SAMPLE sessions for local development and UI only.
 * These are not a confirmed programme. The owner must supply real
 * workshop dates, times (ICT), capacities, and whether each session is open.
 */
export const SAMPLE_SESSION_NOTICE =
	"Sample session for local testing. Not a confirmed programme date.";

export const ruumSampleSessions: RuumSession[] = [
	{
		id: "sample-hand-built-ceramics-2027-01-10",
		workshopId: "hand-built-ceramics",
		startsAt: "2027-01-10T10:00:00+07:00",
		endsAt: "2027-01-10T13:00:00+07:00",
		capacity: 12,
		sample: true,
	},
	{
		id: "sample-hand-built-ceramics-2027-01-17",
		workshopId: "hand-built-ceramics",
		startsAt: "2027-01-17T10:00:00+07:00",
		endsAt: "2027-01-17T13:00:00+07:00",
		capacity: 2,
		sample: true,
	},
	{
		id: "sample-abstract-painting-2027-01-11",
		workshopId: "abstract-painting",
		startsAt: "2027-01-11T14:00:00+07:00",
		endsAt: "2027-01-11T16:30:00+07:00",
		capacity: 14,
		sample: true,
	},
	{
		id: "sample-risograph-zine-studio-2027-01-12",
		workshopId: "risograph-zine-studio",
		startsAt: "2027-01-12T13:00:00+07:00",
		endsAt: "2027-01-12T15:00:00+07:00",
		capacity: 10,
		sample: true,
	},
	{
		id: "sample-observational-portrait-2027-01-13",
		workshopId: "observational-portrait",
		startsAt: "2027-01-13T10:00:00+07:00",
		endsAt: "2027-01-13T13:00:00+07:00",
		capacity: 10,
		sample: true,
	},
	{
		id: "sample-botanical-ink-watercolour-2027-01-14",
		workshopId: "botanical-ink-watercolour",
		startsAt: "2027-01-14T09:30:00+07:00",
		endsAt: "2027-01-14T11:30:00+07:00",
		capacity: 12,
		sample: true,
	},
];
