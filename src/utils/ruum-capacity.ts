export const ACTIVE_BOOKING_STATUSES = ["confirmed", "attended", "checked-in"] as const;

export const SEATS_TAKEN_SQL = `
SELECT COALESCE(SUM(guests), 0) AS taken
FROM ruum_bookings
WHERE session_id = ?
  AND status IN ('confirmed', 'attended', 'checked-in')
`;

export const CONDITIONAL_BOOKING_INSERT_SQL = `
INSERT INTO ruum_bookings (
  id, workshop_id, workshop_title, session_id, name, email, visit_date,
  guests, note, status, created_at, price_thb
)
SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?
WHERE EXISTS (
  SELECT 1
  FROM ruum_sessions s
  WHERE s.id = ?
    AND s.workshop_id = ?
    AND (
      s.capacity - COALESCE((
        SELECT SUM(b.guests)
        FROM ruum_bookings b
        WHERE b.session_id = s.id
          AND b.status IN ('confirmed', 'attended', 'checked-in')
      ), 0)
    ) >= ?
)
`;

export function seatsLeft(capacity: number, taken: number): number {
	return Math.max(0, capacity - Math.max(0, taken));
}

export function canReserve(capacity: number, taken: number, guests: number): boolean {
	return guests >= 1 && taken + guests <= capacity;
}
