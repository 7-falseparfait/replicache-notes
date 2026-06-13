import type { WriteTransaction } from "replicache";
import type { Note, Reaction } from "./types";

export const mutators = {
  createNote: async (tx: WriteTransaction, note: Note) => {
    await tx.set(`note/${note.id}`, note);
  },
  addReaction: async (tx: WriteTransaction, reaction: Reaction) => {
    await tx.set(`reaction/${reaction.id}`, reaction);
  },

  deleteNote: async (tx: WriteTransaction, args: { id: string }) => {
    await tx.del(`note/${args.id}`);
  },

  updateNote: async (
    tx: WriteTransaction,
    args: { id: string; content: string },
  ) => {
    const existing = await tx.get(`note/${args.id}`);
    if (existing) {
      await tx.set(`note/${args.id}`, {
        ...(existing as Note),
        content: args.content,
      });
    }
  },
};
