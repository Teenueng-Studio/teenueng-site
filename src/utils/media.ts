/**
 * Resolve the different image shapes EmDash can put into a content field:
 * a plain path/URL, a seed-style `{ src, alt }`, or a CMS media object with
 * `meta.storageKey` (the editor's upload picker).
 */
export function mediaImageSource(image: unknown): string | undefined {
	if (!image) return undefined;
	if (typeof image === "string") return image.trim() || undefined;
	if (typeof image !== "object") return undefined;

	const value = image as Record<string, unknown>;
	for (const key of ["src", "url", "previewUrl"] as const) {
		const candidate = value[key];
		if (typeof candidate === "string" && candidate.trim()) return candidate.trim();
	}

	// CMS image pickers can store a public path in `id` (for seeded logos),
	// rather than an R2 storage key. Return those paths directly.
	const directId = typeof value.id === "string" ? value.id.trim() : "";
	if (directId.startsWith("/") || /^https?:\/\//i.test(directId)) return directId;

	const provider = typeof value.provider === "string" ? value.provider : "local";
	if (provider !== "local") return undefined;

	const meta = value.meta;
	const storageKey =
		meta && typeof meta === "object" && typeof (meta as Record<string, unknown>).storageKey === "string"
			? ((meta as Record<string, unknown>).storageKey as string)
			: typeof value.storageKey === "string"
				? value.storageKey
				: typeof value.id === "string"
					? value.id
					: "";
	return storageKey ? `/_emdash/api/media/file/${storageKey}` : undefined;
}

export function mediaImageOptimizedSource(image: unknown, width = 1200): string | undefined {
	const src = mediaImageSource(image);
	if (!src) return undefined;
	if (src.startsWith("/_image?") || src.startsWith("data:") || /\.svg(?:\?|$)/i.test(src)) return src;
	if (src.startsWith("/") || src.startsWith("./") || src.startsWith("../")) {
		return `/_image?href=${encodeURIComponent(src)}&w=${width}&q=80&f=webp`;
	}
	return src;
}

export function mediaImageAlt(image: unknown): string {
	if (!image || typeof image !== "object") return "";
	const value = image as Record<string, unknown>;
	return typeof value.alt === "string" ? value.alt : "";
}
