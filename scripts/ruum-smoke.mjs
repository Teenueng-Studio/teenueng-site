#!/usr/bin/env node
const base = process.env.RUUM_SMOKE_BASE ?? "http://127.0.0.1:4321";
const email = `smoke-${Date.now()}@example.com`;

async function check(name, fn) {
	try {
		await fn();
		console.log(`ok  ${name}`);
	} catch (error) {
		console.error(`fail  ${name}`);
		console.error(error instanceof Error ? error.message : error);
		process.exitCode = 1;
	}
}

async function request(path, init) {
	const response = await fetch(`${base}${path}`, { redirect: "manual", ...init });
	return response;
}

await check("home", async () => {
	const response = await request("/");
	if (response.status !== 200) throw new Error(`status ${response.status}`);
});

await check("legacy exhibition URL redirects", async () => {
	const response = await request("/exhibitions/hand-built-ceramics");
	if (response.status !== 301) throw new Error(`status ${response.status}`);
	const location = response.headers.get("location") ?? "";
	if (!location.includes("/workshops/hand-built-ceramics")) throw new Error(location);
});

await check("workshop detail", async () => {
	const response = await request("/workshops/hand-built-ceramics");
	if (response.status !== 200) throw new Error(`status ${response.status}`);
	const html = await response.text();
	if (!html.includes("Upcoming sessions")) throw new Error("missing sessions");
});

await check("sitemap lists workshops", async () => {
	const response = await request("/sitemap.xml");
	const xml = await response.text();
	if (!xml.includes("/workshops/hand-built-ceramics")) throw new Error("workshop URL missing");
});

let bookingId = "";
await check("book a sample session", async () => {
	const sessions = await (await request("/api/ruum/workshops/hand-built-ceramics/sessions")).json();
	const session = (sessions.sessions ?? []).find((entry) => !entry.soldOut && !entry.started);
	if (!session) throw new Error("no bookable session");
	const response = await request("/api/ruum/bookings", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			workshopId: "hand-built-ceramics",
			sessionId: session.id,
			name: "Smoke Tester",
			email,
			guests: 1,
			note: "local smoke test",
		}),
	});
	const body = await response.json();
	if (response.status !== 201) throw new Error(body.error ?? `status ${response.status}`);
	bookingId = body.booking.id;
});

await check("lookup requires email", async () => {
	const denied = await request(`/api/ruum/bookings/${bookingId}`);
	if (denied.status !== 400) throw new Error(`expected 400, got ${denied.status}`);
	const other = await request(`/api/ruum/bookings/${bookingId}?email=other@example.com`);
	if (other.status !== 404) throw new Error(`expected 404, got ${other.status}`);
	const owned = await request(`/api/ruum/bookings/${bookingId}?email=${encodeURIComponent(email)}`);
	if (owned.status !== 200) throw new Error(`status ${owned.status}`);
});

await check("receipt page", async () => {
	const response = await request(`/receipt?id=${bookingId}&email=${encodeURIComponent(email)}`);
	if (response.status !== 200) throw new Error(`status ${response.status}`);
	const html = await response.text();
	if (!html.includes("Workshop receipt")) throw new Error("receipt missing");
});

await check("admin API rejects anonymous access", async () => {
	const response = await request("/api/ruum/admin/bookings");
	if (response.status !== 401) throw new Error(`status ${response.status}`);
	const csv = await request("/api/ruum/admin/bookings.csv");
	if (csv.status !== 401) throw new Error(`csv status ${csv.status}`);
});

await check("cancel booking", async () => {
	const response = await request(`/api/ruum/bookings/${bookingId}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ action: "cancel", email }),
	});
	const body = await response.json();
	if (response.status !== 200) throw new Error(body.error ?? `status ${response.status}`);
	if (body.booking.status !== "cancelled") throw new Error("not cancelled");
});

if (process.exitCode) {
	console.error("Smoke test failed.");
	process.exit(process.exitCode);
}
console.log("Smoke test passed. No email was sent unless RESEND_API_KEY is set.");
