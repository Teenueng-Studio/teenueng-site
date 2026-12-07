import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export interface RuumReceiptBooking {
	id: string;
	exhibitionTitle: string;
	visitDate: string;
	guests: number;
	name: string;
	email: string;
	note?: string | null;
	status: string;
	createdAt?: string | null;
}

export function receiptReference(id: string): string {
	return id.slice(0, 8).toUpperCase();
}

export function receiptVisitLabel(value: string): string {
	const date = new Date(value.length === 10 ? `${value}T12:00:00Z` : value);
	if (Number.isNaN(date.getTime())) return value;
	const day = new Intl.DateTimeFormat("en", {
		weekday: "short",
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(date);
	return value.length > 10 ? `${day} · ${value.slice(11, 16)}` : day;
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

	page.drawText("RUUM", { x: margin, y, size: 28, font: bold, color: ink });
	page.drawText("Booking receipt", { x: margin, y: y - 26, size: 11, font, color: muted });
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

	const titleLines = wrapText(booking.exhibitionTitle, bold, 30, width - margin * 2);
	for (const titleLine of titleLines) {
		page.drawText(titleLine, { x: margin, y, size: 30, font: bold, color: ink });
		y -= 34;
	}

	y -= 6;
	page.drawText(receiptVisitLabel(booking.visitDate), { x: margin, y, size: 13, font: bold, color: ink });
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
		["Visit", receiptVisitLabel(booking.visitDate)],
		["Guests", String(booking.guests)],
		["Status", booking.status],
	];
	for (const [label, value] of rows) {
		page.drawText(label.toUpperCase(), { x: margin, y, size: 7, font, color: muted });
		page.drawText(value, { x: margin + 110, y, size: 11, font, color: ink });
		y -= 24;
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
	page.drawText("Keep this receipt for your visit. Present the reference at the door.", {
		x: margin,
		y,
		size: 9,
		font,
		color: muted,
	});

	pdf.setTitle(`RUUM receipt ${receiptReference(booking.id)}`);
	pdf.setAuthor("RUUM");
	pdf.setSubject(booking.exhibitionTitle);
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
