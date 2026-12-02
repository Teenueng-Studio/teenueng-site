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

		if (url.hostname === "artibition.teenueng.com") {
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
