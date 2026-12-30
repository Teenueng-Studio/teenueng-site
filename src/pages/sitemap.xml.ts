import type { APIRoute } from "astro";
import { getEmDashCollection, getSiteSettings } from "emdash";
import { getRuumWorkshops } from "../teenueng/ruum-workshops";
import { isRuumHost } from "../teenueng/ruum-host";

const escapeXml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");

const isoDate = (value: Date | string | null | undefined) => {
	if (!value) return undefined;
	const date = value instanceof Date ? value : new Date(value);
	return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

const latestDate = (...values: (Date | string | null | undefined)[]) => {
	const times = values
		.map((value) => (value instanceof Date ? value.getTime() : value ? new Date(value).getTime() : NaN))
		.filter((time) => Number.isFinite(time));
	return times.length > 0 ? new Date(Math.max(...times)) : undefined;
};

export const GET: APIRoute = async ({ url }) => {
	const settings = await getSiteSettings();
	const ruumHost = isRuumHost(url);
	const base = ruumHost ? "https://ruum.teenueng.com" : (settings.url || url.origin).replace(/\/$/, "");

	const staticPaths = ruumHost
		? ["/", "/about", "/bookings", "/privacy-policy", "/terms-of-service"]
		: [
				"/",
				"/pugu",
				"/docs",
				"/blog",
				"/announcements",
				"/privacy",
				"/terms",
				"/security",
				"/links",
				"/huuk",
				"/huuk/pricing",
				"/huuk/contact",
			];

	const entries: { path: string; lastmod?: string }[] = staticPaths.map((path) => ({ path }));
	const [teenueng, pages, docs, posts, announcements] = ruumHost
		? [{ entries: [] }, { entries: [] }, { entries: [] }, { entries: [] }, { entries: [] }]
		: await Promise.all([
				getEmDashCollection("teenueng_pages"),
				getEmDashCollection("pages"),
				getEmDashCollection("docs"),
				getEmDashCollection("posts"),
				getEmDashCollection("announcements"),
			]);

	const teenPaths: Record<string, string> = {
		home: "/",
		pugu: "/pugu",
	};
	for (const entry of teenueng.entries) {
		const path = teenPaths[entry.id];
		if (!path) continue;
		entries.push({ path, lastmod: isoDate(entry.data.updatedAt) });
	}

	for (const entry of pages.entries) {
		entries.push({
			path: entry.id === "home" ? "/huuk" : `/huuk/${entry.id}`,
			lastmod: isoDate(entry.data.updatedAt),
		});
	}

	for (const entry of docs.entries) {
		entries.push({
			path: `/docs/${entry.id}`,
			lastmod: isoDate(entry.data.updatedAt),
		});
	}

	for (const entry of posts.entries) {
		entries.push({
			path: `/blog/${entry.id}`,
			lastmod: isoDate(latestDate(entry.data.updatedAt, entry.data.published_on)),
		});
	}

	for (const entry of announcements.entries) {
		entries.push({
			path: `/announcements/${entry.id}`,
			lastmod: isoDate(latestDate(entry.data.updatedAt, entry.data.released_at)),
		});
	}

	if (ruumHost) {
		const workshops = await getRuumWorkshops();
		for (const workshop of workshops) {
			entries.push({ path: `/workshops/${workshop.id}` });
		}
	} else {
		entries.push({ path: "https://ruum.teenueng.com/" });
		const workshops = await getRuumWorkshops();
		for (const workshop of workshops) {
			entries.push({ path: `https://ruum.teenueng.com/workshops/${workshop.id}` });
		}
	}

	const unique = new Map<string, { path: string; lastmod?: string }>();
	for (const entry of entries) {
		if (!unique.has(entry.path)) unique.set(entry.path, entry);
	}

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...[...unique.values()].map((entry) => {
			const loc = entry.path.startsWith("http") ? entry.path : `${base}${entry.path}`;
			return [
				"  <url>",
				`    <loc>${escapeXml(loc)}</loc>`,
				entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : "",
				"  </url>",
			]
				.filter(Boolean)
				.join("\n");
		}),
		"</urlset>",
	].join("\n");

	return new Response(body, {
		headers: {
			"content-type": "application/xml; charset=utf-8",
			"cache-control": "public, max-age=300",
		},
	});
};
