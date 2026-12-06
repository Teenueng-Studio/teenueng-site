CREATE TABLE IF NOT EXISTS ruum_bookings (
  id TEXT PRIMARY KEY,
  exhibition_id TEXT NOT NULL,
  exhibition_title TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  visit_date TEXT NOT NULL,
  guests INTEGER NOT NULL DEFAULT 1,
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ruum_bookings_email ON ruum_bookings(email);
CREATE INDEX IF NOT EXISTS idx_ruum_bookings_exhibition ON ruum_bookings(exhibition_id);
