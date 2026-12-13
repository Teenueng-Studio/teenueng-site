import { getEmDashCollection, getEmDashEntry } from "emdash";
import { mediaImageSource } from "../utils/media";
import { ruumWorkshops as fallback, type RuumWorkshop } from "./ruum-data";

type WorkshopEntry = {
	id: string;
	data?: {
		title?: string;
		summary?: string;
		description?: string;
		instructor?: string;
		duration_minutes?: unknown;
		price_thb?: unknown;
		capacity?: unknown;
		categories?: string;
		what_to_bring?: string;
		image?: unknown;
		images?: unknown;
		sort_order?: number;
	};
};

function toPositiveInteger(value: unknown, fallbackValue = 0): number {
	const parsed = typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
	return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallbackValue;
}

function toList(value: unknown): string[] {
	if (typeof value !== "string") return [];
	return value
		.split(/[\n,]/)
		.map((item) => item.trim())
		.filter(Boolean);
}

function toView(entry: WorkshopEntry): RuumWorkshop | null {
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
	const summary = data.summary ?? "";
	return {
		id: entry.id,
		title: data.title,
		summary,
		description: data.description ?? summary,
		instructor: data.instructor ?? "",
		durationMinutes: toPositiveInteger(data.duration_minutes),
		priceTHB: toPositiveInteger(data.price_thb),
		capacity: toPositiveInteger(data.capacity),
		categories: toList(data.categories),
		whatToBring: toList(data.what_to_bring),
		images: images.length > 0 ? images : fallbackImage ? [fallbackImage] : [],
	};
}

export async function getRuumWorkshops(): Promise<RuumWorkshop[]> {
	try {
		const { entries } = await getEmDashCollection("ruum_workshops");
		const workshops = [...(entries as WorkshopEntry[])]
			.filter((entry) => entry.data?.title)
			.sort((a, b) => (a.data?.sort_order ?? 100) - (b.data?.sort_order ?? 100))
			.map(toView)
			.filter((entry): entry is RuumWorkshop => Boolean(entry));
		if (workshops.length > 0) return workshops;
	} catch {
		// Fall back to bundled seed data when the CMS is unavailable.
	}
	return fallback;
}

export async function getRuumWorkshop(id: string): Promise<RuumWorkshop | undefined> {
	try {
		const { entry } = await getEmDashEntry("ruum_workshops", id);
		if (entry) {
			const view = toView(entry as WorkshopEntry);
			if (view) return view;
		}
	} catch {
		// Fall through to bundled data.
	}
	return fallback.find((entry) => entry.id === id);
}
