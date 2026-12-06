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
	group: "connect" | "social" | "products" | "resources";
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
	/** Official brand SVG served from /public/logos/social. */
	logo?: string;
	/** Wide product wordmark (not a square icon). */
	wordmark?: boolean;
	/** Monochrome mark that must invert on dark surfaces. */
	invertOnDark?: boolean;
	tone: LinktreeTone;
}

export const linktree = {
	name: "Teenueng Studio",
	handle: "teenueng.com",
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
		social: { en: "Business & social", th: "ธุรกิจและโซเชียล" },
		products: { en: "Products", th: "ผลิตภัณฑ์" },
		resources: { en: "Resources", th: "แหล่งข้อมูล" },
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
			logo: "/logos/huuk.svg",
			wordmark: true,
			invertOnDark: true,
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
			logo: "/logos/pugu.svg",
			wordmark: true,
			invertOnDark: true,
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
			logo: "/logos/ruum.svg",
			wordmark: true,
			invertOnDark: true,
			tone: "pink",
		},
		{
			id: "linkedin",
			group: "social",
			label: { en: "LinkedIn", th: "LinkedIn" },
			detail: { en: "Phuwadon Thontra · Founder", th: "ผู้ก่อตั้ง Teenueng Studio" },
			href: "https://www.linkedin.com/in/phuwadon-thontra",
			external: true,
			icon: "linkedin-logo",
			logo: "/logos/social/linkedin.svg",
			tone: "violet",
		},
		{
			id: "x",
			group: "social",
			label: { en: "X", th: "X" },
			detail: { en: "TeeNuenG.com", th: "TeeNuenG.com" },
			href: "https://x.com/teenueng",
			external: true,
			icon: "x-logo",
			logo: "/logos/social/x.svg",
			invertOnDark: true,
			tone: "ink",
		},
		{
			id: "instagram",
			group: "social",
			label: { en: "Instagram", th: "Instagram" },
			detail: { en: "@teenuengstudio", th: "@teenuengstudio" },
			href: "https://www.instagram.com/teenuengstudio",
			external: true,
			icon: "instagram-logo",
			logo: "/logos/social/instagram.svg",
			tone: "pink",
		},
		{
			id: "facebook",
			group: "social",
			label: { en: "Facebook", th: "Facebook" },
			detail: { en: "@teenuengstudio", th: "@teenuengstudio" },
			href: "https://www.facebook.com/teenuengstudio",
			external: true,
			icon: "facebook-logo",
			logo: "/logos/social/facebook.svg",
			tone: "violet",
		},
		{
			id: "github",
			group: "social",
			label: { en: "GitHub", th: "GitHub" },
			detail: { en: "Open-source work", th: "ผลงานโอเพนซอร์ส" },
			href: "https://github.com/Teenueng-Studio",
			external: true,
			icon: "github-logo",
			logo: "/logos/social/github.svg",
			invertOnDark: true,
			tone: "ink",
		},
		{
			id: "docs",
			group: "resources",
			label: { en: "Documentation", th: "เอกสารการใช้งาน" },
			detail: { en: "Guides and API docs", th: "คู่มือและเอกสาร API" },
			href: "https://www.teenueng.com/docs",
			external: true,
			icon: "file-text",
			tone: "ink",
		},
	] satisfies LinktreeLink[],
} as const;
