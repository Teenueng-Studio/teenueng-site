import type { ImageMetadata } from "astro";
import kaowatPhoto from "./assets/kaowat.jpg";
import mockImage from "./assets/mock.webp";
import poohPhoto from "./assets/pooh.jpg";
import {
	capabilities as baseCapabilities,
	principles as basePrinciples,
	products as baseProducts,
	team as baseTeam,
} from "./portfolio-data/content";
import { dict } from "./portfolio-data/i18n";

export type Lang = "en" | "th";
export type LocalizedText = string | { en?: string; th?: string } | null | undefined;

export interface FigureData {
	name: string;
	behavior: "walk" | "jump";
	x1: string;
	x2: string;
	dur: string;
	size: string;
	delay?: string;
}

export interface ProductData {
	name: string;
	meta: LocalizedText;
	description: LocalizedText;
	features: LocalizedText[];
	imageKey?: string;
	imageUrl?: string;
	alt?: LocalizedText;
	href?: string;
}

export interface HomeContent {
	hero: {
		title: LocalizedText;
		lede: LocalizedText;
		primaryLabel: LocalizedText;
		primaryUrl: string;
		secondaryLabel: LocalizedText;
		secondaryUrl: string;
		note: LocalizedText;
		figures: FigureData[];
	};
	work: { title: LocalizedText; products: ProductData[] };
	principles: {
		title: LocalizedText;
		items: { title: LocalizedText; body: LocalizedText }[];
	};
	capabilities: { title: LocalizedText; items: LocalizedText[] };
	team: {
		title: LocalizedText;
		members: {
			name: string;
			role: LocalizedText;
			bio: LocalizedText;
			photoKey?: string;
			photoUrl?: string;
		}[];
	};
	contact: {
		eyebrow: LocalizedText;
		title: LocalizedText;
		lede: LocalizedText;
		email: string;
		ctaLabel: LocalizedText;
	};
}

export interface ProductPageContent {
	product: ProductData;
	siblingHref: string;
	siblingLabel: LocalizedText;
	featuresTitle: LocalizedText;
	backLabel: LocalizedText;
	ctaLabel: LocalizedText;
}

export interface ComponentsPageContent {
	eyebrow: LocalizedText;
	title: LocalizedText;
	lede: LocalizedText;
}

export interface ProductView {
	name: string;
	logo: string;
	meta: string;
	description: string;
	features: string[];
	image: ImageMetadata | string;
	alt: string;
	href?: string;
}

const productLogos: Record<string, string> = {
	pugu: "/logos/pugu.svg",
	huuk: "/logos/huuk.svg",
	ruum: "/logos/ruum.svg",
	pup: "/logos/pup.svg",
};

export function productLogo(name: string): string {
	return productLogos[name.trim().toLowerCase()] ?? "";
}

export interface HomeView {
	hero: {
		title: string;
		lede: string;
		primaryLabel: string;
		primaryUrl: string;
		secondaryLabel: string;
		secondaryUrl: string;
		note: string;
		figures: FigureData[];
	};
	work: { title: string; products: ProductView[] };
	principles: { title: string; items: { title: string; body: string }[] };
	capabilities: { title: string; items: string[] };
	team: {
		title: string;
		members: { name: string; role: string; bio: string; photo: ImageMetadata | string }[];
	};
	contact: { eyebrow: string; title: string; lede: string; email: string; ctaLabel: string };
}

export interface ProductPageView {
	product: ProductView;
	siblingHref: string;
	siblingLabel: string;
	featuresTitle: string;
	backLabel: string;
	ctaLabel: string;
}

export interface ComponentsPageView {
	eyebrow: string;
	title: string;
	lede: string;
}

const productImages: Record<string, ImageMetadata> = {
	mock: mockImage,
	pugu: mockImage,
	huuk: mockImage,
	ruum: mockImage,
};

const teamPhotos: Record<string, ImageMetadata> = {
	pooh: poohPhoto,
	kaowat: kaowatPhoto,
};

function localized(key: string): { en: string; th: string } {
	return { en: dict[key]?.en ?? "", th: dict[key]?.th ?? "" };
}

function text(value: LocalizedText, lang: Lang, fallback = ""): string {
	if (typeof value === "string") return value;
	if (value && typeof value === "object") {
		const selected = value[lang] ?? value.en ?? value.th;
		if (typeof selected === "string") return selected;
	}
	return fallback;
}

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function stringValue(value: unknown, fallback = ""): string {
	return typeof value === "string" ? value : fallback;
}

function imageValue(
	url: unknown,
	key: unknown,
	fallback: ImageMetadata,
): ImageMetadata | string {
	const resolvedUrl = stringValue(url).trim();
	if (resolvedUrl) return resolvedUrl;
	const resolvedKey = stringValue(key);
	return productImages[resolvedKey] ?? teamPhotos[resolvedKey] ?? fallback;
}

function productData(
	name: string,
	meta: LocalizedText,
	description: LocalizedText,
	features: LocalizedText[],
	alt: LocalizedText,
	imageKey: string,
	href?: string,
): ProductData {
	return { name, meta, description, features, alt, imageKey, href };
}

export function defaultHomeContent(): HomeContent {
	const defaultProducts = baseProducts.map((product, index) =>
		productData(
			product.name,
			localized(`product.${index}.meta`),
			localized(`product.${index}.desc`),
			product.features.map((_, featureIndex) =>
				localized(`product.${index}.feature.${featureIndex}`),
			),
			{ en: product.alt, th: product.alt },
			index === 0 ? "pugu" : index === 1 ? "huuk" : "ruum",
			index === 0 ? "https://pugu.teenueng.com" : index === 1 ? "https://huuk.teenueng.com/" : "https://ruum.teenueng.com",
		),
	);

	return {
		hero: {
			title: localized("hero.title"),
			lede: localized("hero.lede"),
			primaryLabel: localized("cta.contact"),
			primaryUrl: "#contact",
			secondaryLabel: localized("cta.work"),
			secondaryUrl: "#work",
			note: localized("hero.note"),
			figures: [
				{ name: "Pooh", behavior: "walk", x1: "3%", x2: "48%", dur: "15s", size: "84px" },
				{ name: "Kaowat", behavior: "jump", x1: "76%", x2: "76%", dur: "1s", size: "84px" },
			],
		},
		work: { title: localized("work.title"), products: defaultProducts },
		principles: {
			title: localized("principles.title"),
			items: basePrinciples.map((_, index) => ({
				title: localized(`principle.${index}.title`),
				body: localized(`principle.${index}.body`),
			})),
		},
		capabilities: {
			title: localized("capabilities.title"),
			items: baseCapabilities.map((_, index) => localized(`capability.${index}`)),
		},
		team: {
			title: localized("team.title"),
			members: baseTeam.map((member, index) => ({
				name: member.name,
				role: localized(`member.${index}.role`),
				bio: localized(`member.${index}.bio`),
				photoKey: index === 0 ? "pooh" : "kaowat",
			})),
		},
		contact: {
			eyebrow: localized("contact.eyebrow"),
			title: localized("contact.title"),
			lede: localized("contact.lede"),
			email: "info@teenueng.com",
			ctaLabel: localized("cta.contact"),
		},
	};
}

export function defaultProductPageContent(): ProductPageContent {
	const product = defaultHomeContent().work.products[0];
	return {
		product,
		siblingHref: "/huuk",
		siblingLabel: { en: "See HUUK →", th: "ดู HUUK →" },
		featuresTitle: localized("page.features"),
		backLabel: localized("page.back"),
		ctaLabel: localized("cta.contact"),
	};
}

export function defaultComponentsPageContent(): ComponentsPageContent {
	return {
		eyebrow: localized("components.eyebrow"),
		title: localized("components.title"),
		lede: localized("components.lede"),
	};
}

function productView(product: ProductData, fallback: ProductData, lang: Lang): ProductView {
	const features = Array.isArray(product.features) ? product.features : fallback.features;
	const resolvedFeatures = features.length > 0 ? features : fallback.features;
	const fallbackImage = imageValue(fallback.imageUrl, fallback.imageKey, mockImage);
	const name = stringValue(product.name, fallback.name);
	return {
		name,
		logo: productLogo(name),
		meta: text(product.meta, lang, text(fallback.meta, lang)),
		description: text(product.description, lang, text(fallback.description, lang)),
		features: resolvedFeatures.map((feature, index) =>
			text(feature, lang, text(fallback.features[index], lang)),
		),
		image: imageValue(
			product.imageUrl,
			product.imageKey,
			typeof fallbackImage === "string" ? mockImage : fallbackImage,
		),
		alt: text(product.alt, lang, text(fallback.alt, lang)),
		href: stringValue(product.href, fallback.href ?? "") || undefined,
	};
}

export function homeView(content: unknown, lang: Lang): HomeView {
	const defaults = defaultHomeContent();
	const source = record(content);
	const hero = record(source.hero);
	const work = record(source.work);
	const principles = record(source.principles);
	const capabilities = record(source.capabilities);
	const team = record(source.team);
	const contact = record(source.contact);

	const figures =
		Array.isArray(hero.figures) && hero.figures.length > 0
			? hero.figures.map((figure, index) => {
					const value = record(figure);
					const fallback = defaults.hero.figures[index] ?? defaults.hero.figures[0];
					return {
						name: stringValue(value.name, fallback.name),
						behavior: value.behavior === "jump" ? "jump" : fallback.behavior,
						x1: stringValue(value.x1, fallback.x1),
						x2: stringValue(value.x2, fallback.x2),
						dur: stringValue(value.dur, fallback.dur),
						size: stringValue(value.size, fallback.size),
						delay: stringValue(value.delay, fallback.delay ?? ""),
					};
				})
			: defaults.hero.figures;

	const sourceProducts =
		Array.isArray(work.products) && work.products.length > 0
			? work.products
			: defaults.work.products;
	const products = sourceProducts.map((product, index) =>
		productView(
			record(product) as unknown as ProductData,
			defaults.work.products[index] ?? defaults.work.products[0],
			lang,
		),
	);

	const sourcePrinciples =
		Array.isArray(principles.items) && principles.items.length > 0
			? principles.items
			: defaults.principles.items;
	const principleItems = sourcePrinciples.map((principle, index) => {
		const value = record(principle);
		const fallback = defaults.principles.items[index] ?? defaults.principles.items[0];
		return {
			title: text(value.title as LocalizedText, lang, text(fallback.title, lang)),
			body: text(value.body as LocalizedText, lang, text(fallback.body, lang)),
		};
	});

	const sourceCapabilities =
		Array.isArray(capabilities.items) && capabilities.items.length > 0
			? capabilities.items
			: defaults.capabilities.items;
	const capabilityItems = sourceCapabilities.map((capability, index) =>
		text(capability as LocalizedText, lang, text(defaults.capabilities.items[index], lang)),
	);

	const sourceMembers =
		Array.isArray(team.members) && team.members.length > 0
			? team.members
			: defaults.team.members;
	const members = sourceMembers.map((member, index) => {
		const value = record(member);
		const fallback = defaults.team.members[index] ?? defaults.team.members[0];
		const photoFallback = imageValue(
			fallback.photoUrl,
			fallback.photoKey,
			index === 0 ? poohPhoto : kaowatPhoto,
		);
		return {
			name: stringValue(value.name, fallback.name),
			role: text(value.role as LocalizedText, lang, text(fallback.role, lang)),
			bio: text(value.bio as LocalizedText, lang, text(fallback.bio, lang)),
			photo: imageValue(
				value.photoUrl,
				value.photoKey,
				typeof photoFallback === "string" ? poohPhoto : photoFallback,
			),
		};
	});

	return {
		hero: {
			title: text(hero.title as LocalizedText, lang, text(defaults.hero.title, lang)),
			lede: text(hero.lede as LocalizedText, lang, text(defaults.hero.lede, lang)),
			primaryLabel: text(
				hero.primaryLabel as LocalizedText,
				lang,
				text(defaults.hero.primaryLabel, lang),
			),
			primaryUrl: stringValue(hero.primaryUrl, defaults.hero.primaryUrl),
			secondaryLabel: text(
				hero.secondaryLabel as LocalizedText,
				lang,
				text(defaults.hero.secondaryLabel, lang),
			),
			secondaryUrl: stringValue(hero.secondaryUrl, defaults.hero.secondaryUrl),
			note: text(hero.note as LocalizedText, lang, text(defaults.hero.note, lang)),
			figures,
		},
		work: {
			title: text(work.title as LocalizedText, lang, text(defaults.work.title, lang)),
			products,
		},
		principles: {
			title: text(
				principles.title as LocalizedText,
				lang,
				text(defaults.principles.title, lang),
			),
			items: principleItems,
		},
		capabilities: {
			title: text(
				capabilities.title as LocalizedText,
				lang,
				text(defaults.capabilities.title, lang),
			),
			items: capabilityItems,
		},
		team: {
			title: text(team.title as LocalizedText, lang, text(defaults.team.title, lang)),
			members,
		},
		contact: {
			eyebrow: text(
				contact.eyebrow as LocalizedText,
				lang,
				text(defaults.contact.eyebrow, lang),
			),
			title: text(contact.title as LocalizedText, lang, text(defaults.contact.title, lang)),
			lede: text(contact.lede as LocalizedText, lang, text(defaults.contact.lede, lang)),
			email: stringValue(contact.email, defaults.contact.email),
			ctaLabel: text(
				contact.ctaLabel as LocalizedText,
				lang,
				text(defaults.contact.ctaLabel, lang),
			),
		},
	};
}

export function productPageView(content: unknown, lang: Lang): ProductPageView {
	const defaults = defaultProductPageContent();
	const source = record(content);
	return {
		product: productView(
			record(source.product) as unknown as ProductData,
			defaults.product,
			lang,
		),
		siblingHref: stringValue(source.siblingHref, defaults.siblingHref),
		siblingLabel: text(
			source.siblingLabel as LocalizedText,
			lang,
			text(defaults.siblingLabel, lang),
		),
		featuresTitle: text(
			source.featuresTitle as LocalizedText,
			lang,
			text(defaults.featuresTitle, lang),
		),
		backLabel: text(
			source.backLabel as LocalizedText,
			lang,
			text(defaults.backLabel, lang),
		),
		ctaLabel: text(
			source.ctaLabel as LocalizedText,
			lang,
			text(defaults.ctaLabel, lang),
		),
	};
}

export function componentsPageView(content: unknown, lang: Lang): ComponentsPageView {
	const defaults = defaultComponentsPageContent();
	const source = record(content);
	return {
		eyebrow: text(source.eyebrow as LocalizedText, lang, text(defaults.eyebrow, lang)),
		title: text(source.title as LocalizedText, lang, text(defaults.title, lang)),
		lede: text(source.lede as LocalizedText, lang, text(defaults.lede, lang)),
	};
}

