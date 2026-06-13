export type Note = {
  id: string;
  content: string;
  created_at: number;
};

export type Reaction = {
  id: string;
  note_id: string;
  emoji: string;
  created_at: number;
};
