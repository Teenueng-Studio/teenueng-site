export interface RuumWorkshop {
	id: string;
	title: string;
	summary: string;
	description: string;
	instructor: string;
	durationMinutes: number;
	priceTHB: number;
	capacity: number;
	categories: string[];
	images: string[];
	whatToBring: string[];
}

export const ruumWorkshops: RuumWorkshop[] = [
	{
		id: "hand-built-ceramics",
		title: "Hand-Built Ceramics",
		summary:
			"Shape a set of cups and a small vessel by hand, then finish them in a stoneware glaze.",
		description:
			"A slow, grounding introduction to hand-building. You will learn pinch, coil and slab techniques, then use them to make three pieces of your own. Mali works with each maker individually on form, surface and proportion. All clay, tools, firing and glazes are included, and your finished pieces will be ready for collection three weeks after the session.",
		instructor: "Mali Thongchai",
		durationMinutes: 180,
		priceTHB: 1850,
		capacity: 12,
		categories: ["Ceramics", "Hand-building"],
		images: ["/workshops/ceramics.jpg"],
		whatToBring: [
			"An apron or clothes you do not mind dusting with clay",
			"A hand towel",
			"Your favourite trimming tool, if you have one",
		],
	},
	{
		id: "abstract-painting",
		title: "Abstract Painting",
		summary:
			"Build colour, gesture and texture across a large canvas in a single, generous session.",
		description:
			"Anan introduces the language of abstract painting through colour mixing, mark-making and composition. The session moves from quick warm-up studies to a larger canvas, with space to work intuitively and quiet guidance when you want it. Acrylic paint, brushes, canvas and aprons are provided.",
		instructor: "Anan Srisuk",
		durationMinutes: 150,
		priceTHB: 1650,
		capacity: 14,
		categories: ["Painting", "Abstraction"],
		images: ["/workshops/abstract-painting.jpg"],
		whatToBring: [
			"Clothes you are happy to paint in",
			"A reference image or two, optional",
			"A notebook for colour notes",
		],
	},
	{
		id: "risograph-zine-studio",
		title: "Risograph Zine Studio",
		summary:
			"Turn sketches into a two-colour risograph zine, from layout to the final staple.",
		description:
			"A hands-on afternoon in the print studio. Petch explains how risograph colour separation works, then helps you prepare artwork, expose screens and print a short run of your own zine. You will leave with twenty copies and a clear understanding of the process. Paper and two ink colours are included.",
		instructor: "Petch Lertwattana",
		durationMinutes: 120,
		priceTHB: 1200,
		capacity: 10,
		categories: ["Printmaking", "Zines"],
		images: ["/workshops/risograph.jpg"],
		whatToBring: [
			"A5 sketches or digital files on a USB drive",
			"An idea for a short zine",
			"A light jacket for the print room",
		],
	},
	{
		id: "observational-portrait",
		title: "Observational Portrait",
		summary:
			"Draw a portrait from life with a focus on structure, light and a steadier line.",
		description:
			"Nok guides a small group through the fundamentals of observational portraiture. Short warm-up studies build into a longer sitting with a live model, and the focus stays on seeing clearly rather than making something polished. Easels, boards and paper are provided; please bring your preferred dry media.",
		instructor: "Nok Chaiyaporn",
		durationMinutes: 180,
		priceTHB: 1450,
		capacity: 10,
		categories: ["Drawing", "Portrait"],
		images: ["/workshops/portrait.jpg"],
		whatToBring: [
			"A sketchbook and your preferred dry media",
			"A favourite object or photograph to draw",
			"An eraser and a soft cloth",
		],
	},
	{
		id: "botanical-ink-watercolour",
		title: "Botanical Ink & Watercolour",
		summary:
			"Make your own botanical ink and use it to paint loose, observant studies of plants.",
		description:
			"Kanya begins with a short walk through the courtyard to gather leaves and flowers, then shows you how to extract colour into a simple ink. The rest of the session is spent painting botanical studies with ink and watercolour, learning how to layer washes without losing the line. Materials and a take-home ink bottle are included.",
		instructor: "Kanya Prasert",
		durationMinutes: 120,
		priceTHB: 1350,
		capacity: 12,
		categories: ["Painting", "Botanical"],
		images: ["/workshops/botanical-ink.jpg"],
		whatToBring: [
			"An apron",
			"A few leaves or flowers from your garden, optional",
			"A small jar for your ink",
		],
	},
];
