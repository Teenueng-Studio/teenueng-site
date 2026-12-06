CREATE TABLE IF NOT EXISTS ruum_security_events (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ruum_security_kind_ip ON ruum_security_events(kind, ip_hash, created_at);
