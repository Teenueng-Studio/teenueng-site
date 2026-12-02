import handler, {
	createScheduledHandler,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";

export { EmDashRoom, EmDashRoomSite, PluginBridge };

const emdash = {
	...handler,
	scheduled: createScheduledHandler(),
};

const cacheable = (request: Request) => {
	if (request.method !== "GET") return false;
	if (request.headers.get("authorization")) return false;
	const cookie = request.headers.get("cookie") ?? "";
	if (/astro-session|emdash_session/i.test(cookie)) return false;
	const url = new URL(request.url);
	if (url.pathname.startsWith("/_emdash") || url.pathname.startsWith("/api/")) return false;
	if (
		url.searchParams.has("preview") ||
		url.searchParams.has("token") ||
		url.searchParams.has("onboarding")
	) {
		return false;
	}
	return true;
};

export default {
	...emdash,
	async fetch(
		request: Request<unknown, IncomingRequestCfProperties<unknown>>,
		env: unknown,
		ctx: ExecutionContext,
	): Promise<Response> {
		const url = new URL(request.url);
		if (url.hostname === "teenueng.com") {
			url.hostname = "www.teenueng.com";
			return Response.redirect(url.toString(), 301);
		}

		if (
			url.hostname === "room.teenueng.com" ||
			url.hostname === "aubaib.teenueng.com" ||
			url.hostname === "app-aubaib.teenueng.com"
		) {
			return Response.redirect("https://pup.teenueng.com/", 301);
		}

		if (url.hostname === "pup.teenueng.com") {
			const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>PUP — Coming soon</title>
<style>
  :root { color-scheme: light; --ink: #161616; --muted: #6b7280; --line: #e5e7eb; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100dvh; display: grid; place-items: center; padding: 28px; background: #fff; color: var(--ink); font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  main { width: min(760px, 100%); }
  .mark { width: 120px; height: auto; display: block; margin-bottom: 56px; }
  .eyebrow { margin: 0 0 18px; color: var(--muted); font-size: 11px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; }
  h1 { margin: 0; font-size: clamp(72px, 16vw, 180px); font-weight: 900; letter-spacing: -.08em; line-height: .78; text-transform: uppercase; }
  p { max-width: 32rem; margin: 30px 0 0; color: var(--muted); font-size: 17px; font-weight: 400; line-height: 1.65; }
  footer { display: flex; flex-wrap: wrap; gap: 18px; align-items: center; margin-top: 54px; border-top: 1px solid var(--line); padding-top: 20px; font-size: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }
  a { color: var(--ink); text-underline-offset: 4px; }
</style>
</head>
<body>
<main>
  <img class="mark" src="https://www.teenueng.com/teenueng-logo.svg" alt="Teenueng Studio" width="665" height="264" />
  <p class="eyebrow">Teenueng Studio · Coming soon</p>
  <h1>PUP</h1>
  <p>PUP is still being built. The rooms, realtime conversation and small-community tools will open here when they are ready.</p>
  <footer>
    <a href="https://www.teenueng.com">Teenueng Studio</a>
    <a href="mailto:hello@teenueng.com">hello@teenueng.com</a>
  </footer>
</main>
</body>
</html>`;
			return new Response(html, {
				status: 200,
				headers: {
					"content-type": "text/html; charset=utf-8",
					"cache-control": "no-store",
					"x-robots-tag": "noindex",
				},
			});
		}

		if (url.hostname === "artibition.teenueng.com") {
			return Response.redirect(`https://ruum.teenueng.com${url.pathname}${url.search}`, 301);
		}

		if (url.hostname === "ruum.teenueng.com") {
			let path = url.pathname.replace(/\/+$/, "") || "/";
			if (path === "/en" || path === "/th") path = "/";
			else if (path.startsWith("/en/") || path.startsWith("/th/")) path = path.slice(3);

			const routes: Record<string, string> = {
				"/": "/artibition",
				"/about": "/artibition/about",
				"/blog": "/artibition/blog",
				"/exhibition": "/artibition/exhibitions",
				"/privacy-policy": "/artibition/privacy",
				"/terms-of-service": "/artibition/terms",
			};
			const target = new URL(
				(routes[path] ?? (path === "/" ? "/artibition" : `/artibition${path}`)) + url.search,
				"https://www.teenueng.com",
			);
			return Response.redirect(target.toString(), 301);
		}

		if (!cacheable(request) || typeof caches === "undefined") {
			return emdash.fetch(request, env, ctx);
		}

		const cache = (caches as unknown as { default: Cache }).default;
		const cacheKey = new Request(url.toString(), { method: "GET" });
		const cached = await cache.match(cacheKey);
		if (cached) {
			const hit = new Response(cached.body, cached);
			hit.headers.set("x-teen-cache", "HIT");
			return hit;
		}

		const response = await emdash.fetch(request, env, ctx);
		const contentType = response.headers.get("content-type") ?? "";
		if (
			response.status === 200 &&
			contentType.includes("text/html") &&
			!response.headers.get("set-cookie")
		) {
			const headers = new Headers(response.headers);
			headers.set("cache-control", "public, max-age=0, s-maxage=60, stale-while-revalidate=300");
			headers.set("x-teen-cache", "MISS");
			const cacheResponse = new Response(response.body, {
				status: response.status,
				statusText: response.statusText,
				headers,
			});
			ctx.waitUntil(cache.put(cacheKey, cacheResponse.clone()));
			return cacheResponse;
		}
		return response;
	},
} satisfies ExportedHandler;
