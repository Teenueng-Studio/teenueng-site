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

export function mediaImageAlt(image: unknown): string {
	if (!image || typeof image !== "object") return "";
	const value = image as Record<string, unknown>;
	return typeof value.alt === "string" ? value.alt : "";
}
