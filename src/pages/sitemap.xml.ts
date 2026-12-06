import type { APIRoute } from "astro";
import { getEmDashCollection, getSiteSettings } from "emdash";
import { artibitionExhibitions } from "../teenueng/artibition-data";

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

export const GET: APIRoute = async ({ url }) => {
	const settings = await getSiteSettings();
	const base = (settings.url || url.origin).replace(/\/$/, "");

	const staticPaths = [
		"/",
		"/pugu",
		"/artibition",
		"/artibition/about",
		"/artibition/exhibitions",
		"/artibition/blog",
		"/artibition/privacy",
		"/artibition/terms",
		"/docs",
		"/blog",
		"/announcements",
		"/privacy",
		"/terms",
		"/security",
		"/links",
		"/huuk/",
		"/huuk/pricing",
		"/huuk/contact",
		"/huuk/docs",
	];

	const entries: { path: string; lastmod?: string }[] = staticPaths.map((path) => ({ path }));
	for (const exhibition of artibitionExhibitions) {
		entries.push({ path: `/artibition/exhibitions/${exhibition.id}` });
	}

	const [teenueng, pages, docs, posts, announcements] = await Promise.all([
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
		entries.push({ path });
	}

	for (const entry of pages.entries) {
		entries.push({ path: entry.id === "home" ? "/huuk/" : `/huuk/${entry.id}` });
	}

	for (const entry of docs.entries) {
		entries.push({ path: `/docs/${entry.id}` });
	}

	for (const entry of posts.entries) {
		entries.push({ path: `/blog/${entry.id}`, lastmod: isoDate(entry.data.published_on) });
	}

	for (const entry of announcements.entries) {
		entries.push({
			path: `/announcements/${entry.id}`,
			lastmod: isoDate(entry.data.released_at),
		});
	}

	const unique = new Map<string, { path: string; lastmod?: string }>();
	for (const entry of entries) {
		if (!unique.has(entry.path)) unique.set(entry.path, entry);
	}

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...[...unique.values()].map((entry) => {
			const loc = `${base}${entry.path}`;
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
