CREATE TABLE IF NOT EXISTS contact_message (
  id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  name TEXT,
  email TEXT,
  subject TEXT,
  message TEXT,
  source TEXT
);
