import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { getRuumExhibitions } from "../../../../teenueng/ruum-exhibitions";
import { getRuumAgenda } from "../../../../teenueng/ruum-agenda";
import { sendReceiptEmail } from "../../../../utils/ruum-email";

interface BookingBody {
  exhibitionId?: unknown;
  name?: unknown;
  email?: unknown;
  visitDate?: unknown;
  guests?: unknown;
  note?: unknown;
  website?: unknown;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export const POST: APIRoute = async ({ request }) => {
  const db = (env as { DB?: D1Database }).DB;
  if (!db) return json({ error: "Booking service unavailable" }, 503);

  let body: BookingBody;
  try {
    body = (await request.json()) as BookingBody;
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  // Hidden honeypot: accept bots silently without writing a row.
  if (text(body.website, 200)) {
    return json({ booking: { id: crypto.randomUUID() } }, 201);
  }

  const exhibition = (await getRuumExhibitions()).find((entry) => entry.id === text(body.exhibitionId, 40));
  const name = text(body.name, 80);
  const email = text(body.email, 160).toLowerCase();
  const visitDate = text(body.visitDate, 32);
  const note = text(body.note, 500);
  const guests = Math.max(1, Math.min(10, Number.parseInt(String(body.guests ?? "1"), 10) || 1));

  if (!exhibition) return json({ error: "Exhibition not found" }, 404);
  if (name.length < 2) return json({ error: "Please enter your name" }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Please enter a valid email" }, 400);
  if (!/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2})?$/.test(visitDate))
    return json({ error: "Please choose an available visit date" }, 400);
  const visit = new Date(`${visitDate.slice(0, 10)}T00:00:00Z`);
  const year = visit.getUTCFullYear();
  if (Number.isNaN(visit.getTime()) || year < 2024 || year > 2100) {
    return json({ error: "Please choose a valid visit date" }, 400);
  }
  const agenda = await getRuumAgenda(exhibition.id);
  if (!(agenda?.visitSlots ?? []).includes(visitDate)) {
    return json({ error: "Please choose an available visit date" }, 400);
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  await db
    .prepare(
      `INSERT INTO ruum_bookings
       (id, exhibition_id, exhibition_title, name, email, visit_date, guests, note, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?)`,
    )
    .bind(id, exhibition.id, exhibition.title, name, email, visitDate, guests, note, createdAt)
    .run();

  let emailSent = false;
  try {
    emailSent = await sendReceiptEmail({
      id,
      exhibitionTitle: exhibition.title,
      visitDate,
      guests,
      name,
      email,
      note,
      status: "confirmed",
      createdAt,
    });
  } catch (error) {
    console.error("Could not send RUUM receipt email", error);
  }

  return json(
    {
      booking: {
        id,
        exhibitionId: exhibition.id,
        exhibitionTitle: exhibition.title,
        visitDate,
        guests,
        status: "confirmed",
        createdAt,
      },
      emailSent,
    },
    201,
  );
};
