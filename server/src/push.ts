import { Request, Response } from "express";
import db from "./db";
import { poke } from "./poke";

export function push(req: Request, res: Response) {
  const mutations = req.body.mutations;
  for (const mutation of mutations) {
    const { clientID, id, name, args } = mutation;

    const row = db
      .prepare(
        "SELECT last_mutation_id FROM replicache_clients WHERE client_id = ?",
      )
      .get(clientID) as { last_mutation_id: number } | undefined;

    const lastMutationID = row?.last_mutation_id ?? 0;

    if (id <= lastMutationID) {
      continue;
    }

    if (name === "createNote") {
      db.prepare(
        "INSERT OR IGNORE INTO notes (id, content, created_at) VALUES (?, ?, ?)",
      ).run(args.id, args.content, args.created_at);
    }
    if (name === "addReaction") {
      db.prepare(
        "INSERT OR IGNORE INTO reactions (id, note_id, emoji, created_at) VALUES (?, ?, ?, ?)",
      ).run(args.id, args.note_id, args.emoji, args.created_at);
    }
    if (name === "updateNote") {
      db.prepare("UPDATE notes SET content = ? WHERE id = ?").run(
        args.content,
        args.id,
      );
    }
    if (name === "deleteNote") {
      db.prepare("DELETE FROM notes WHERE id = ?").run(args.id);
      db.prepare("DELETE FROM reactions WHERE note_id = ?").run(args.id);
    }

    db.prepare(
      "INSERT INTO replicache_clients (client_id, last_mutation_id) VALUES (?, ?) ON CONFLICT(client_id) DO UPDATE SET last_mutation_id = ?",
    ).run(clientID, id, id);
  }

  poke();
  res.json({ status: "ok" });
}
