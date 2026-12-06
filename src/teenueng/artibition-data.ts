export interface RUUMExhibition {
	id: string;
	title: string;
	categories: string[];
	date: string;
	location: string;
	description: string;
	longDescription: string;
	imageUrl: string;
}

export const artibitionExhibitions: RUUMExhibition[] = [
	{
		id: "1",
		title: "Echoes of Silence",
		categories: ["Installation", "Minimalism"],
		date: "Oct 12 - Nov 30, 2026",
		location: "Paris, France",
		description:
			"A profound exploration of minimalistic spaces and the absence of noise in contemporary urban environments.",
		longDescription:
			"Echoes of Silence challenges the viewer to step into a realm where sound is deliberately removed from the sensory equation. Through immersive installations, brutalist structures and delicate line work, the collection forces introspection.",
		imageUrl: "/artibition/mock/exhibition-1.svg",
	},
	{
		id: "2",
		title: "Neon Horizons",
		categories: ["Digital Art", "Installation"],
		date: "Dec 05 - Jan 20, 2027",
		location: "Tokyo, Japan",
		description:
			"Illuminating the future through vibrant light installations and cyberpunk-inspired digital artworks.",
		longDescription:
			"An electrifying journey into the cyberpunk aesthetic, Neon Horizons showcases the intersection of technology and art.",
		imageUrl: "/artibition/mock/exhibition-2.svg",
	},
	{
		id: "3",
		title: "The Raw Canvas",
		categories: ["Painting", "Mixed Media"],
		date: "Feb 14 - Mar 25, 2027",
		location: "New York, USA",
		description:
			"Unfiltered, unedited, and raw. A collection of brutalist expressions from emerging underground artists.",
		longDescription:
			"A visceral survey of raw, unmediated painting and mixed media. No themes, no filters — just the unedited voice of a new generation.",
		imageUrl: "/artibition/mock/exhibition-3.svg",
	},
	{
		id: "4",
		title: "Material Reverie",
		categories: ["Sculpture", "Textile"],
		date: "Mar 01 - Apr 15, 2027",
		location: "Berlin, Germany",
		description:
			"Textile and sculptural works exploring memory, decay, and the poetry of material.",
		longDescription:
			"An intimate dialogue between cloth, clay, and rust. Artists transform the discarded and the fragile into meditations on time and touch.",
		imageUrl: "/artibition/mock/exhibition-4.svg",
	},
	{
		id: "5",
		title: "After Fire",
		categories: ["Installation", "Photography"],
		date: "Apr 20 - Jun 10, 2027",
		location: "Athens, Greece",
		description:
			"Artists respond to climate disasters with works made from ash, burnt wood, and recovered materials.",
		longDescription:
			"A powerful collective response to recent wildfires. Artists from affected regions present works created directly from the ruins.",
		imageUrl: "/artibition/mock/exhibition-5.svg",
	},
	{
		id: "6",
		title: "Infinite Loop",
		categories: ["Digital Art", "AI Art"],
		date: "May 01 - Jul 01, 2027",
		location: "Singapore",
		description:
			"Generative systems and recursive algorithms that never resolve, presented by artists working with code and feedback loops.",
		longDescription:
			"A group show of artists working with code, feedback loops, and self-modifying systems. The works are alive — they change every time you look.",
		imageUrl: "/artibition/mock/exhibition-6.svg",
	},
	{
		id: "7",
		title: "Shadow Archive",
		categories: ["Photography", "Mixed Media"],
		date: "Jun 15 - Aug 20, 2027",
		location: "Mexico City, Mexico",
		description:
			"Photographic and archival works that question what gets preserved and what is erased.",
		longDescription:
			"Using found photographs, redacted documents, and personal archives, artists explore memory as both evidence and fiction.",
		imageUrl: "/artibition/mock/exhibition-7.svg",
	},
	{
		id: "8",
		title: "Machine Reverie",
		categories: ["Digital Art", "AI Art"],
		date: "Oct 05 - Nov 22, 2027",
		location: "Seoul, South Korea",
		description:
			"New media artists explore what happens when machines begin to dream, from neural hallucinations to robotic sculpture.",
		longDescription:
			"An ambitious survey of AI-generated art, robotic sculpture, and neural network hallucinations. The exhibition asks: when machines create, who is the real artist?",
		imageUrl: "/artibition/mock/exhibition-8.svg",
	},
];
