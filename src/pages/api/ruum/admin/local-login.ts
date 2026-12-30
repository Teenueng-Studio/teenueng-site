import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { adminCookie, createAdminToken } from "../../../../utils/ruum-admin";

function isLocalHost(url: URL): boolean {
	return (
		url.hostname === "localhost" ||
		url.hostname === "127.0.0.1" ||
		url.hostname === "ruum.localhost" ||
		url.hostname.endsWith(".localhost")
	);
}

export const POST: APIRoute = async ({ request }) => {
	const url = new URL(request.url);
	if (!import.meta.env.DEV || !isLocalHost(url)) {
		return new Response("Not found", { status: 404 });
	}
	const expected = (env as { RUUM_LOCAL_ADMIN_PASSWORD?: string }).RUUM_LOCAL_ADMIN_PASSWORD ?? "";
	if (!expected) {
		return new Response(JSON.stringify({ error: "Local admin login is not configured" }), {
			status: 503,
			headers: { "content-type": "application/json; charset=utf-8" },
		});
	}
	let password = "";
	try {
		const body = (await request.json()) as { password?: unknown };
		password = typeof body.password === "string" ? body.password : "";
	} catch {
		return new Response(JSON.stringify({ error: "Invalid request" }), { status: 400 });
	}
	if (password !== expected) {
		return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
	}
	const token = await createAdminToken("local-admin@localhost");
	return new Response(JSON.stringify({ ok: true }), {
		status: 200,
		headers: {
			"content-type": "application/json; charset=utf-8",
			"cache-control": "no-store",
			"set-cookie": adminCookie(token, false),
		},
	});
};
