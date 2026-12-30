import { defineMiddleware } from "astro:middleware";
import { isRuumHost } from "./teenueng/ruum-host";

const CLEAN_PAGES = new Set(["/", "/about", "/bookings", "/admin", "/privacy-policy", "/terms-of-service", "/privacy", "/terms", "/receipt"]);

function isCleanPage(path: string): boolean {
	return CLEAN_PAGES.has(path) || /^\/(workshops|exhibitions)\/[^/]+$/.test(path);
}

export const onRequest = defineMiddleware((context, next) => {
	if (!import.meta.env.DEV) return next();
	const path = context.url.pathname;
	const devRuum = isRuumHost(context.url);

	if (!devRuum) {
		if (path === "/ruum" || path.startsWith("/ruum/")) {
			return new Response("Not found", {
				status: 404,
				headers: { "content-type": "text/plain; charset=utf-8" },
			});
		}
		return next();
	}

	if (isCleanPage(path)) {
		return context.rewrite(path === "/" ? "/ruum" : `/ruum${path}`);
	}
	return next();
});
