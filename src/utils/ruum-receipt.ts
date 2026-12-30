import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { formatRuumSessionRange } from "../teenueng/ruum-time";

export interface RuumReceiptBooking {
	id: string;
	workshopTitle: string;
	visitDate: string;
	sessionEndsAt?: string | null;
	guests: number;
	name: string;
	email: string;
	note?: string | null;
	status: string;
	createdAt?: string | null;
	priceTHB?: number | null;
	receiptUrl?: string | null;
}

export function receiptReference(id: string): string {
	return id.slice(0, 8).toUpperCase();
}

export function receiptVisitLabel(value: string, endsAt?: string | null): string {
	if (value.includes("T") || value.includes("+")) return formatRuumSessionRange(value, endsAt);
	const date = new Date(value.length === 10 ? `${value}T12:00:00Z` : value);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat("en-GB", {
		weekday: "short",
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(date);
}

export function receiptPriceLabel(priceTHB: number | null | undefined, guests: number): string {
	if (!priceTHB || priceTHB <= 0) return "Price on record unavailable";
	const total = priceTHB * guests;
	return `THB ${priceTHB.toLocaleString("en-US")} per person · THB ${total.toLocaleString("en-US")} total`;
}

export function receiptFileName(id: string): string {
	return `ruum-receipt-${receiptReference(id)}.pdf`;
}

export async function createReceiptPdf(booking: RuumReceiptBooking): Promise<Uint8Array> {
	const pdf = await PDFDocument.create();
	const page = pdf.addPage([595.28, 841.89]);
	const font = await pdf.embedFont(StandardFonts.Helvetica);
	const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
	const { width, height } = page.getSize();
	const margin = 56;
	const ink = rgb(0.09, 0.09, 0.09);
	const muted = rgb(0.42, 0.45, 0.5);
	const line = rgb(0.88, 0.89, 0.91);
	let y = height - 72;
	const sessionLabel = receiptVisitLabel(booking.visitDate, booking.sessionEndsAt);

	page.drawText("RUUM", { x: margin, y, size: 28, font: bold, color: ink });
	page.drawText("Workshop receipt", { x: margin, y: y - 26, size: 11, font, color: muted });
	page.drawText(receiptReference(booking.id), {
		x: width - margin - 90,
		y,
		size: 11,
		font: bold,
		color: ink,
	});
	page.drawText("REFERENCE", {
		x: width - margin - 90,
		y: y - 15,
		size: 7,
		font,
		color: muted,
	});

	y -= 70;
	page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: 1, color: line });
	y -= 38;

	const titleLines = wrapText(booking.workshopTitle, bold, 30, width - margin * 2);
	for (const titleLine of titleLines) {
		page.drawText(titleLine, { x: margin, y, size: 30, font: bold, color: ink });
		y -= 34;
	}

	y -= 6;
	page.drawText(sessionLabel, { x: margin, y, size: 13, font: bold, color: ink });
	y -= 20;
	page.drawText(`${booking.guests} ${booking.guests === 1 ? "guest" : "guests"} · ${booking.status}`, {
		x: margin,
		y,
		size: 10,
		font,
		color: muted,
	});

	y -= 46;
	page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: 1, color: line });
	y -= 30;

	const rows: Array<[string, string]> = [
		["Name", booking.name],
		["Email", booking.email],
		["Session", sessionLabel],
		["Guests", String(booking.guests)],
		["Price", receiptPriceLabel(booking.priceTHB, booking.guests)],
		["Status", booking.status],
	];
	for (const [label, value] of rows) {
		page.drawText(label.toUpperCase(), { x: margin, y, size: 7, font, color: muted });
		const valueLines = wrapText(value, font, 11, width - margin * 2 - 110);
		page.drawText(valueLines[0] ?? "", { x: margin + 110, y, size: 11, font, color: ink });
		y -= 24;
		for (const extra of valueLines.slice(1)) {
			page.drawText(extra, { x: margin + 110, y, size: 11, font, color: ink });
			y -= 16;
		}
	}

	if (booking.note) {
		y -= 6;
		page.drawText("NOTE", { x: margin, y, size: 7, font, color: muted });
		y -= 16;
		for (const noteLine of wrapText(booking.note, font, 10, width - margin * 2 - 110)) {
			page.drawText(noteLine, { x: margin + 110, y, size: 10, font, color: ink });
			y -= 14;
		}
	}

	y -= 30;
	page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: 1, color: line });
	y -= 26;
	page.drawText("Keep this receipt for your workshop. Present the reference at the door.", {
		x: margin,
		y,
		size: 9,
		font,
		color: muted,
	});

	pdf.setTitle(`RUUM receipt ${receiptReference(booking.id)}`);
	pdf.setAuthor("RUUM");
	pdf.setSubject(booking.workshopTitle);
	return pdf.save();
}

function wrapText(text: string, font: { widthOfTextAtSize: (text: string, size: number) => number }, size: number, maxWidth: number): string[] {
	const words = text.split(/\s+/);
	const lines: string[] = [];
	let current = "";
	for (const word of words) {
		const next = current ? `${current} ${word}` : word;
		if (font.widthOfTextAtSize(next, size) <= maxWidth || !current) {
			current = next;
		} else {
			lines.push(current);
			current = word;
		}
	}
	if (current) lines.push(current);
	return lines;
}
