import Database from "better-sqlite3";
const db = Database("notes.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reactions (
    id TEXT PRIMARY KEY,
    note_id TEXT NOT NULL,
    emoji TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS replicache_clients (
    client_id TEXT PRIMARY KEY,
    last_mutation_id INTEGER NOT NULL DEFAULT 0
  );
`);
export default db;
