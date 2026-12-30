import handler, {
	createScheduledHandler,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";

declare const __RUUM_DEV__: boolean;

export { EmDashRoom, EmDashRoomSite, PluginBridge };

const emdash = {
	...handler,
	scheduled: createScheduledHandler(),
};

const cacheable = (request: Request) => {
	if (request.method !== "GET") return false;
	if (request.headers.get("authorization")) return false;
	const cookie = request.headers.get("cookie") ?? "";
	if (/astro-session|emdash_session|ruum_admin/i.test(cookie)) return false;
	const url = new URL(request.url);
	if (url.pathname === "/admin" || url.pathname === "/ruum/admin") return false;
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
		const localDev =
			url.hostname === "localhost" ||
			url.hostname === "127.0.0.1" ||
			url.hostname === "::1" ||
			url.hostname === "[::1]" ||
			url.hostname.endsWith(".localhost");
		if (url.protocol === "http:" && !localDev) {
			url.protocol = "https:";
			return Response.redirect(url.toString(), 301);
		}
		if (url.hostname === "teenueng.com") {
			url.hostname = "www.teenueng.com";
			return Response.redirect(url.toString(), 301);
		}

		if (url.hostname.endsWith(".workers.dev")) {
			return Response.redirect(`https://www.teenueng.com${url.pathname}${url.search}`, 301);
		}

		if (!url.pathname.startsWith("/_emdash") && url.pathname !== "/") {
			const canonicalPath = url.pathname.replace(/\/+$/, "");
			if (canonicalPath !== url.pathname) {
				url.pathname = canonicalPath;
				return Response.redirect(url.toString(), 301);
			}
		}

		if (
			url.hostname === "room.teenueng.com" ||
			url.hostname === "aubaib.teenueng.com" ||
			url.hostname === "app-aubaib.teenueng.com"
		) {
			return Response.redirect("https://www.teenueng.com/", 301);
		}

		if (url.hostname === "pup.teenueng.com") {
			return new Response("Gone", {
				status: 410,
				headers: {
					"content-type": "text/plain; charset=utf-8",
					"cache-control": "no-store",
					"x-robots-tag": "noindex",
				},
			});
		}

		// RUUM lives at its own origin. The internal /ruum route is never public.
		if (
			url.hostname === "www.teenueng.com" &&
			(url.pathname === "/ruum" || url.pathname.startsWith("/ruum/"))
		) {
			return new Response("Not found", {
				status: 404,
				headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
			});
		}

		let effectiveRequest = request;
		if (url.hostname === "ruum.teenueng.com") {
			let path = url.pathname.replace(/\/+$/, "") || "/";
			if (path === "/en" || path === "/th") path = "/";
			else if (path.startsWith("/en/") || path.startsWith("/th/")) path = path.slice(3);
			if (path === "/ruum" || path.startsWith("/ruum/")) {
				const rest = path.slice("/ruum".length) || "/";
				return Response.redirect(`https://ruum.teenueng.com${rest}${url.search}`, 301);
			}
			if (path === "/blog") {
				return new Response("Not found", {
					status: 404,
					headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
				});
			}
			const routes: Record<string, string> = {
				"/": "/ruum",
				"/about": "/ruum/about",
				"/admin": "/ruum/admin",
				"/bookings": "/ruum/bookings",
				"/privacy-policy": "/ruum/privacy",
				"/terms-of-service": "/ruum/terms",
				"/privacy": "/ruum/privacy",
				"/terms": "/ruum/terms",
				"/receipt": "/ruum/receipt",
			};
			let target = routes[path];
			if (!target && /^\/(workshops|exhibitions)\/[^/]+$/.test(path)) target = `/ruum${path}`;
			if (target) {
				url.pathname = target;
				effectiveRequest = new Request(url.toString(), request) as typeof effectiveRequest;
			}
		}

		const localRuum = __RUUM_DEV__ || url.hostname === "ruum.localhost";
		if (localRuum) {
			let path = url.pathname.replace(/\/+$/, "") || "/";
			if (path === "/ruum" || path.startsWith("/ruum/")) {
				const rest = path.slice("/ruum".length) || "/";
				return Response.redirect(new URL(rest + url.search, url).toString(), 302);
			}
			const localRoutes: Record<string, string> = {
				"/": "/ruum",
				"/about": "/ruum/about",
				"/admin": "/ruum/admin",
				"/bookings": "/ruum/bookings",
				"/privacy-policy": "/ruum/privacy",
				"/terms-of-service": "/ruum/terms",
				"/privacy": "/ruum/privacy",
				"/terms": "/ruum/terms",
				"/receipt": "/ruum/receipt",
			};
			let localTarget = localRoutes[path];
			if (!localTarget && /^\/(workshops|exhibitions)\/[^/]+$/.test(path)) localTarget = `/ruum${path}`;
			if (localTarget) {
				url.pathname = localTarget;
				effectiveRequest = new Request(url.toString(), request) as typeof effectiveRequest;
			}
		}

		if (import.meta.env.DEV || !cacheable(effectiveRequest) || typeof caches === "undefined") {
			return emdash.fetch(effectiveRequest, env, ctx);
		}

		const cache = (caches as unknown as { default: Cache }).default;
		const cacheUrl = new URL(url.toString());
	// Bump this when HTML/CSS changes must invalidate Workers Cache entries.
	cacheUrl.searchParams.set("__teen_cache", "20261230launch1");
	const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });
		const cached = await cache.match(cacheKey);
		if (cached) {
			const hit = new Response(cached.body, cached);
			hit.headers.set("x-teen-cache", "HIT");
			return hit;
		}

		const response = await emdash.fetch(effectiveRequest, env, ctx);
		const contentType = response.headers.get("content-type") ?? "";
		if ((response.headers.get("cache-control") ?? "").includes("no-store")) return response;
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
