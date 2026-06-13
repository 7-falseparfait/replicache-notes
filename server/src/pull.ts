import { Request, Response } from "express";
import db from "./db";
import type { Note, Reaction } from "./types";

export function pull(req: Request, res: Response) {
  const notes = db
    .prepare("SELECT * FROM notes ORDER BY created_at ASC")
    .all() as Note[];
  const reactions = db
    .prepare("SELECT * FROM reactions ORDER BY created_at ASC")
    .all() as Reaction[];
  const patch = [
    { op: "clear" },
    ...notes.map((note: Note) => ({
      op: "put",
      key: `note/${note.id}`,
      value: note,
    })),
    ...reactions.map((reaction: Reaction) => ({
      op: "put",
      key: `reaction/${reaction.id}`,
      value: reaction,
    })),
  ];

  const clients = db
    .prepare("SELECT client_id, last_mutation_id FROM replicache_clients")
    .all() as { client_id: string; last_mutation_id: number }[];
  const lastMutationIDChanges = Object.fromEntries(
    clients.map((c) => [c.client_id, c.last_mutation_id]),
  );

  res.json({
    lastMutationIDChanges,
    cookie: Date.now(),
    patch,
  });
}
