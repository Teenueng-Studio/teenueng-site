import mockImage from "../assets/mock.webp";
import poohPhoto from "../assets/pooh.jpg";
import kaowatPhoto from "../assets/kaowat.jpg";

export interface Product {
  name: string;
  meta: string;
  description: string;
  features: string[];
  image: ImageMetadata;
  alt: string;
}

export const products: Product[] = [
  {
    name: "Pugu",
    meta: "Productivity · Second brain · AI",
    description:
      "A private AI secretary that turns daily life into an RPG quest board: a structured database, a block-based editor, and an assistant that keeps your data entirely your own.",
    features: [
      "Private AI secretary",
      "RPG quest boards",
      "Block-based editor",
      "Webhooks & REST API",
    ],
    image: mockImage,
    alt: "Pugu workspace configuration screen",
  },
  {
    name: "Huuk",
    meta: "Productivity · Content planning",
    description:
      "A bilingual content planner for Thai and English teams, rebuilt from a spreadsheet people already trusted: plan, review, measure, and budget in one place.",
    features: [
      "Monthly content planner",
      "Smart calendar",
      "Feed review & approvals",
      "Performance & budget",
    ],
    image: mockImage,
    alt: "Huuk content planner application",
  },
  {
    name: "Artibition",
    meta: "Community · Culture",
    description:
      "A global platform for discovering art exhibitions anywhere in the world, with a light publishing CMS and a bilingual public site quietly behind it.",
    features: [
      "Discover exhibitions worldwide",
      "Bilingual EN / TH",
      "Publishing CMS",
      "Exhibition galleries",
    ],
    image: mockImage,
    alt: "Artibition exhibition discovery platform",
  },
];

export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    title: "Born from real content work",
    body: "Every product starts from how creators and marketers actually work: calendars, drafts, approvals, feeds, and budgets. We build the version they deserved.",
  },
  {
    title: "Small surface, whole job",
    body: "Calm interfaces with sharp edges. We design the least software that does the entire job (plan, publish, measure), then stop.",
  },
  {
    title: "Own it, keep it fast",
    body: "Self-hostable stacks, honest engineering, and data that belongs to you, never rented from someone else.",
  },
];

export interface Member {
  name: string;
  photo: ImageMetadata;
  role: string;
  bio: string;
}

// TODO: confirm roles/bios (names are set; adjust the copy as needed).
export const team: Member[] = [
  {
    name: "Pooh",
    photo: poohPhoto,
    role: "Founder · Full-Stack Developer · Product Producer",
    bio: "Founder, full-stack developer, and product producer. Sets the direction and builds every product end to end.",
  },
  {
    name: "Kaowat",
    photo: kaowatPhoto,
    role: "CEO · CFO · CMO · COO · CIO · CTO",
    bio: "Runs the business side: strategy, finance, marketing, operations, and technology.",
  },
];

export const capabilities: string[] = [
  "Product design & design systems",
  "Web engineering & front-end",
  "APIs, data & backend",
  "Self-hosting, deployment & operations",
];
