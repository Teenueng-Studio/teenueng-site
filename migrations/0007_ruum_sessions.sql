-- RUUM workshop sessions with capacity. Apply locally with:
--   wrangler d1 execute huuk-site-db --local --file migrations/0007_ruum_sessions.sql
-- Do not apply to production from this change set.
--
-- SAMPLE rows below are labelled sample=1. They are not a confirmed
-- Dec 2026 / Jan 2027 programme. Replace them with owner-supplied sessions
-- before opening public booking.

ALTER TABLE ruum_bookings ADD COLUMN session_id TEXT;
ALTER TABLE ruum_bookings ADD COLUMN price_thb INTEGER;
ALTER TABLE ruum_bookings ADD COLUMN cancelled_at TEXT;

CREATE INDEX IF NOT EXISTS idx_ruum_bookings_session ON ruum_bookings(session_id);
CREATE INDEX IF NOT EXISTS idx_ruum_bookings_session_status ON ruum_bookings(session_id, status);

CREATE TABLE IF NOT EXISTS ruum_sessions (
  id TEXT PRIMARY KEY,
  workshop_id TEXT NOT NULL,
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  sample INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ruum_sessions_workshop_starts ON ruum_sessions(workshop_id, starts_at);

INSERT OR IGNORE INTO ruum_sessions (id, workshop_id, starts_at, ends_at, capacity, sample, created_at) VALUES
  ('sample-hand-built-ceramics-2027-01-10', 'hand-built-ceramics', '2027-01-10T10:00:00+07:00', '2027-01-10T13:00:00+07:00', 12, 1, '2026-12-30T00:00:00.000Z'),
  ('sample-hand-built-ceramics-2027-01-17', 'hand-built-ceramics', '2027-01-17T10:00:00+07:00', '2027-01-17T13:00:00+07:00', 2, 1, '2026-12-30T00:00:00.000Z'),
  ('sample-abstract-painting-2027-01-11', 'abstract-painting', '2027-01-11T14:00:00+07:00', '2027-01-11T16:30:00+07:00', 14, 1, '2026-12-30T00:00:00.000Z'),
  ('sample-risograph-zine-studio-2027-01-12', 'risograph-zine-studio', '2027-01-12T13:00:00+07:00', '2027-01-12T15:00:00+07:00', 10, 1, '2026-12-30T00:00:00.000Z'),
  ('sample-observational-portrait-2027-01-13', 'observational-portrait', '2027-01-13T10:00:00+07:00', '2027-01-13T13:00:00+07:00', 10, 1, '2026-12-30T00:00:00.000Z'),
  ('sample-botanical-ink-watercolour-2027-01-14', 'botanical-ink-watercolour', '2027-01-14T09:30:00+07:00', '2027-01-14T11:30:00+07:00', 12, 1, '2026-12-30T00:00:00.000Z');
