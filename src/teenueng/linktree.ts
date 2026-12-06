/**
 * Teenueng's shared link-in-bio content.
 *
 * Kept as plain data so the page, a name card, or another Teenueng surface can
 * reuse the same links without copying URLs around.
 */

export interface LocalizedText {
	en: string;
	th: string;
}

export type LinktreeTone = "mint" | "yellow" | "pink" | "violet" | "ink";

export interface LinktreeLink {
	id: string;
	group: "connect" | "products" | "elsewhere";
	label: LocalizedText;
	detail?: LocalizedText;
	href: string;
	external?: boolean;
	/** Render as the one filled, high-contrast action. */
	primary?: boolean;
	/** Phosphor icon name (`envelope`, `globe`, `code`, `file-text`). */
	icon: string;
	/** Optional monogram shown instead of an icon (product links). */
	glyph?: string;
	tone: LinktreeTone;
}

export const linktree = {
	name: "Teenueng Studio",
	handle: "teenueng.com",
	avatar: "/brand-mark.png",
	email: "info@teenueng.com",
	location: {
		en: "Bangkok, Thailand",
		th: "กรุงเทพฯ ประเทศไทย",
	} satisfies LocalizedText,
	bio: {
		en: "Independent software studio in Thailand. Calm, useful tools for content creators and marketers.",
		th: "สตูดิโอซอฟต์แวร์อิสระจากกรุงเทพฯ เราสร้างเครื่องมือที่เรียบง่ายและใช้งานจริงสำหรับครีเอเตอร์และนักการตลาดคอนเทนต์",
	} satisfies LocalizedText,
	groups: {
		connect: { en: "Work with us", th: "ร่วมงานกับเรา" },
		products: { en: "Products", th: "ผลิตภัณฑ์" },
		elsewhere: { en: "Elsewhere", th: "ที่อื่น ๆ" },
	} satisfies Record<LinktreeLink["group"], LocalizedText>,
	links: [
		{
			id: "contact",
			group: "connect",
			label: { en: "Start a project", th: "เริ่มโปรเจกต์" },
			detail: { en: "info@teenueng.com", th: "info@teenueng.com" },
			href: "mailto:info@teenueng.com",
			primary: true,
			icon: "envelope",
			tone: "mint",
		},
		{
			id: "work",
			group: "connect",
			label: { en: "See our work", th: "ดูผลงานของเรา" },
			detail: { en: "Products and selected projects", th: "สินค้าและโปรเจกต์ที่เลือกสรร" },
			href: "https://www.teenueng.com/#work",
			external: true,
			icon: "globe",
			tone: "ink",
		},
		{
			id: "huuk",
			group: "products",
			label: { en: "HUUK", th: "HUUK" },
			detail: {
				en: "Content planning & social studio",
				th: "วางแผนคอนเทนต์และสตูดิโอโซเชียล",
			},
			href: "https://huuk.teenueng.com",
			external: true,
			icon: "sparkle",
			glyph: "H",
			tone: "yellow",
		},
		{
			id: "pugu",
			group: "products",
			label: { en: "PUGU", th: "PUGU" },
			detail: { en: "Private AI secretary", th: "เลขาส่วนตัว AI" },
			href: "https://pugu.teenueng.com",
			external: true,
			icon: "sparkle",
			glyph: "P",
			tone: "mint",
		},
		{
			id: "ruum",
			group: "products",
			label: { en: "RUUM", th: "RUUM" },
			detail: {
				en: "Discover art exhibitions worldwide",
				th: "ค้นพบนิทรรศการศิลปะทั่วโลก",
			},
			href: "https://ruum.teenueng.com",
			external: true,
			icon: "sparkle",
			glyph: "R",
			tone: "pink",
		},
		{
			id: "github",
			group: "elsewhere",
			label: { en: "GitHub", th: "GitHub" },
			detail: { en: "Open-source work", th: "ผลงานโอเพนซอร์ส" },
			href: "https://github.com/Teenueng-Studio",
			external: true,
			icon: "code",
			tone: "violet",
		},
		{
			id: "docs",
			group: "elsewhere",
			label: { en: "Documentation", th: "เอกสารการใช้งาน" },
			detail: { en: "Guides and API docs", th: "คู่มือและเอกสาร API" },
			href: "https://www.teenueng.com/docs",
			external: true,
			icon: "file-text",
			tone: "ink",
		},
	] satisfies LinktreeLink[],
} as const;
