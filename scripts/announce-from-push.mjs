#!/usr/bin/env node
/**
 * Publishes a daily "Teenueng site" announcement from the commits in a push.
 *
 * One announcement is created per day (Asia/Bangkok). Later pushes on the same
 * day append their changes to that entry instead of creating a second one.
 * Commits are mapped from conventional-commit prefixes to the announcement
 * change types: feat -> feature, fix -> fix, everything else -> improvement.
 *
 * Required env:
 *   EMDASH_API_TOKEN  EmDash personal access token (content:read + content:write)
 * Optional env:
 *   SITE_URL          Site origin (default https://www.teenueng.com)
 *   DRY_RUN=1         Print the payload instead of publishing
 */

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const SITE_URL = (process.env.SITE_URL || "https://www.teenueng.com").replace(/\/+$/, "");
const COLLECTION_URL = `${SITE_URL}/_emdash/api/content/announcements`;
const TOKEN = (process.env.EMDASH_API_TOKEN || "").trim();
const DRY_RUN = process.env.DRY_RUN === "1";
const TIME_ZONE = "Asia/Bangkok";
const MAX_CHANGES = 20;

const CONVENTIONAL = /^([a-z]+)(?:\(([^)]+)\))?!?:\s+(.+)$/i;
const SKIP_TYPES = new Set(["content", "release", "announce", "announcement"]);
const SKIP_AUTHORS = /\[bot\]$/i;
const TYPE_MAP = {
	feat: "feature",
	feature: "feature",
	fix: "fix",
	hotfix: "fix",
	revert: "fix",
	perf: "improvement",
	refactor: "improvement",
	style: "improvement",
	docs: "improvement",
	doc: "improvement",
	chore: "improvement",
	ci: "improvement",
	build: "improvement",
	test: "improvement",
};
const UPPERCASE_SCOPES = new Set(["ruum", "huuk", "pugu", "pup", "cms", "api", "ui", "seo", "pdf", "d1", "r2"]);

function fail(message) {
	console.error(`auto-announce: ${message}`);
	process.exit(1);
}

function escapeRegExp(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function formatScope(scope) {
	const lower = scope.toLowerCase();
	if (UPPERCASE_SCOPES.has(lower)) return lower.toUpperCase();
	return scope.charAt(0).toUpperCase() + scope.slice(1);
}

function capitalize(value) {
	return value.charAt(0).toUpperCase() + value.slice(1);
}

function loadEvent() {
	try {
		return JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
	} catch {
		return {};
	}
}

function commitsFromEvent(event) {
	if (!Array.isArray(event.commits) || event.commits.length === 0) return null;
	return event.commits.map((commit) => ({
		message: commit.message ?? "",
		author: commit.author?.username ?? commit.author?.name ?? "",
	}));
}

function commitsFromHead() {
	try {
		const output = execFileSync("git", ["log", "-1", "--pretty=format:%s%x00%an"], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
		});
		const [subject = "", author = ""] = output.split("\u0000");
		return [{ message: subject, author }];
	} catch {
		return [];
	}
}

function parseCommit(commit) {
	const firstLine = String(commit.message || "").split("\n")[0].trim();
	if (!firstLine) return null;
	if (/\[skip announcement\]/i.test(firstLine)) return null;
	if (/^merge\b/i.test(firstLine)) return null;
	if (SKIP_AUTHORS.test(commit.author || "")) return null;

	const match = firstLine.match(CONVENTIONAL);
	const rawType = match ? match[1].toLowerCase() : "";
	if (SKIP_TYPES.has(rawType)) return null;

	const scope = match?.[2]?.trim() ?? "";
	let text = (match ? match[3] : firstLine).trim().replace(/\s+/g, " ").replace(/\.$/, "");
	if (!text) return null;

	text = capitalize(text);
	if (scope && !new RegExp(`\\b${escapeRegExp(scope)}\\b`, "i").test(text)) {
		text = `${formatScope(scope)}: ${text}`;
	}

	return { type: TYPE_MAP[rawType] ?? "improvement", text };
}

function mergeChanges(...lists) {
	const seen = new Set();
	const merged = [];
	for (const change of lists.flat()) {
		if (!change || typeof change.text !== "string") continue;
		const text = change.text.trim();
		if (!text) continue;
		const key = text.toLowerCase();
		if (seen.has(key)) continue;
		seen.add(key);
		const type = ["feature", "fix", "improvement"].includes(change.type)
			? change.type
			: "improvement";
		merged.push({ type, text });
	}
	const priority = { feature: 0, fix: 1, improvement: 2 };
	merged.sort((a, b) => priority[a.type] - priority[b.type]);
	return merged.slice(0, MAX_CHANGES);
}

function summaryFor(changes) {
	const counts = { feature: 0, fix: 0, improvement: 0 };
	for (const change of changes) counts[change.type] += 1;

	const labels = {
		feature: ["feature", "features"],
		fix: ["fix", "fixes"],
		improvement: ["improvement", "improvements"],
	};
	const parts = [];
	for (const type of ["feature", "fix", "improvement"]) {
		if (counts[type] > 0) {
			parts.push(`${counts[type]} ${labels[type][counts[type] === 1 ? 0 : 1]}`);
		}
	}
	const list = parts.length <= 1 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
	return `${capitalize(list)} shipped to the Teenueng site.`;
}

function bodyFor(changes, dateLabel) {
	const count = changes.length === 1 ? "1 change" : `${changes.length} changes`;
	return [
		{
			_type: "block",
			_key: "auto0",
			style: "normal",
			markDefs: [],
			children: [
				{
					_type: "span",
					_key: "auto0s",
					text: `This update shipped ${count} to the Teenueng site on ${dateLabel}.`,
					marks: [],
				},
			],
		},
	];
}

function dateLabelFor(date) {
	return new Intl.DateTimeFormat("en-GB", {
		timeZone: TIME_ZONE,
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(date);
}

function datePartsFor(date) {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: TIME_ZONE,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).formatToParts(date);
	const get = (type) => parts.find((part) => part.type === type)?.value ?? "";
	return { year: get("year"), month: get("month"), day: get("day") };
}

async function api(method, path, body) {
	const response = await fetch(`${COLLECTION_URL}${path}`, {
		method,
		headers: {
			Authorization: `Bearer ${TOKEN}`,
			Accept: "application/json",
			"Content-Type": "application/json",
			"User-Agent": "teenueng-auto-announcer",
		},
		body: body === undefined ? undefined : JSON.stringify(body),
	});

	const raw = await response.text();
	let json = null;
	try {
		json = raw ? JSON.parse(raw) : null;
	} catch {
		json = null;
	}

	if (!response.ok) {
		const message = json?.error?.message || raw || response.statusText;
		const error = new Error(`${method} ${path || "/"} failed (${response.status}): ${message}`);
		error.status = response.status;
		error.payload = json;
		throw error;
	}

	return json;
}

async function createAnnouncement({ slug, data }) {
	const created = await api("POST", "", { slug, data });
	const item = created?.data?.item;
	if (!item?.id) fail("create returned no item id");
	await api("POST", `/${encodeURIComponent(item.id)}/publish`, {});
	console.log(`auto-announce: created ${slug} (${item.id})`);
}

async function updateAnnouncement(existing, incomingChanges, dateLabel) {
	const existingChanges = Array.isArray(existing.data?.changes) ? existing.data.changes : [];
	const changes = mergeChanges(existingChanges, incomingChanges);
	const data = {
		changes,
		summary: summaryFor(changes),
		body: bodyFor(changes, dateLabel),
	};

	const put = () =>
		api("PUT", `/${encodeURIComponent(existing.id)}`, {
			data,
			_rev: existing._rev,
		});

	try {
		await put();
	} catch (error) {
		if (error.status !== 409) throw error;
		const latest = await api("GET", `/${encodeURIComponent(existing.slug ?? existing.id)}`);
		const item = latest?.data?.item;
		if (!item) throw error;
		const merged = mergeChanges(
			Array.isArray(item.data?.changes) ? item.data.changes : [],
			incomingChanges,
		);
		const latestData = {
			changes: merged,
			summary: summaryFor(merged),
			body: bodyFor(merged, dateLabel),
		};
		await api("PUT", `/${encodeURIComponent(item.id)}`, {
			data: latestData,
			_rev: latest.data?._rev,
		});
		existing = item;
	}

	await api("POST", `/${encodeURIComponent(existing.id)}/publish`, {});
	console.log(
		`auto-announce: updated ${existing.slug ?? existing.id} (${existing.id})`,
	);
}

async function main() {
	if (!DRY_RUN && !TOKEN) {
		fail("EMDASH_API_TOKEN is not set. Add it as a GitHub Actions secret.");
	}

	const event = loadEvent();
	const commits = commitsFromEvent(event) ?? commitsFromHead();
	const incomingChanges = commits.map(parseCommit).filter(Boolean);

	if (incomingChanges.length === 0) {
		console.log("auto-announce: no announceable commits, nothing to do.");
		return;
	}

	const now = new Date();
	const { year, month, day } = datePartsFor(now);
	const dateLabel = dateLabelFor(now);
	const slug = `site-${year}-${month}-${day}`;
	const data = {
		title: `Teenueng site · ${dateLabel}`,
		release_version: `${year}.${month}.${day}`,
		summary: summaryFor(incomingChanges),
		released_at: now.toISOString(),
		channel: "stable",
		changes: mergeChanges(incomingChanges),
		body: bodyFor(mergeChanges(incomingChanges), dateLabel),
	};

	if (DRY_RUN) {
		console.log(JSON.stringify({ slug, data }, null, 2));
		return;
	}

	let existing = null;
	try {
		const result = await api("GET", `/${encodeURIComponent(slug)}`);
		existing = result?.data?.item
			? { ...result.data.item, _rev: result.data._rev }
			: null;
	} catch (error) {
		if (error.status !== 404) throw error;
	}

	if (existing) {
		await updateAnnouncement(existing, incomingChanges, dateLabel);
	} else {
		await createAnnouncement({ slug, data });
	}
}

main().catch((error) => {
	console.error(`auto-announce: ${error.message}`);
	process.exit(1);
});
