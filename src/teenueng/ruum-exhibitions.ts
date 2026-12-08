import { getEmDashCollection, getEmDashEntry } from "emdash";
import { mediaImageSource } from "../utils/media";
import { ruumExhibitions as fallback, type RUUMExhibition } from "./ruum-data";

type ExhibitionEntry = {
	id: string;
	data?: {
		title?: string;
		date?: string;
		location?: string;
		categories?: string;
		description?: string;
		long_description?: string;
		image?: unknown;
		images?: unknown;
		sort_order?: number;
	};
};

function toView(entry: ExhibitionEntry): RUUMExhibition | null {
	const data = entry.data;
	if (!data?.title) return null;
	const rawImages = Array.isArray(data.images) ? data.images : [];
	const images = rawImages
		.map((item) => {
			if (item && typeof item === "object" && "image" in item) {
				return mediaImageSource((item as { image?: unknown }).image);
			}
			return mediaImageSource(item);
		})
		.filter((image): image is string => Boolean(image));
	const fallbackImage = typeof data.image === "string" ? data.image : "";
	return {
		id: entry.id,
		title: data.title,
		categories: String(data.categories ?? "")
			.split(",")
			.map((category) => category.trim())
			.filter(Boolean),
		date: data.date ?? "",
		location: data.location ?? "",
		description: data.description ?? "",
		longDescription: data.long_description ?? data.description ?? "",
		imageUrl: images[0] ?? fallbackImage,
		images,
	};
}

export async function getRuumExhibitions(): Promise<RUUMExhibition[]> {
	try {
		const { entries } = await getEmDashCollection("ruum_exhibitions");
		const exhibitions = [...(entries as ExhibitionEntry[])]
			.filter((entry) => entry.data?.title)
			.sort((a, b) => (a.data?.sort_order ?? 100) - (b.data?.sort_order ?? 100))
			.map(toView)
			.filter((entry): entry is RUUMExhibition => Boolean(entry));
		if (exhibitions.length > 0) return exhibitions;
	} catch {
		// Fall back to bundled seed data when the CMS is unavailable.
	}
	return fallback;
}

export async function getRuumExhibition(id: string): Promise<RUUMExhibition | undefined> {
	try {
		const { entry } = await getEmDashEntry("ruum_exhibitions", id);
		if (entry) {
			const view = toView(entry as ExhibitionEntry);
			if (view) return view;
		}
	} catch {
		// Fall through to bundled data.
	}
	return fallback.find((entry) => entry.id === id);
}
