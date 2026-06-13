import { useSubscribe } from "replicache-react";
import { rep } from "./replicache";
import type { Note, Reaction } from "./types";

function App() {
  const notes = useSubscribe(
    rep,
    async (tx) => {
      const list = await tx.scan({ prefix: "note/" }).values().toArray();
      return list as Note[];
    },
    { default: [] },
  );

  const reactions = useSubscribe(
    rep,
    async (tx) => {
      const list = await tx.scan({ prefix: "reaction/" }).values().toArray();
      return list as Reaction[];
    },
    { default: [] },
  );

  async function createNote() {
    const id = crypto.randomUUID();
    await rep.mutate.createNote({
      id,
      content: "New note",
      created_at: Date.now(),
    });
  }

  const updateNote = async (id: string, content: string) => {
    if (content.trim()) {
      await rep.mutate.updateNote({ id, content: content.trim() });
    }
  };

  const handleAddReaction = async (noteId: string, emoji: string) => {
    const id = crypto.randomUUID();
    await rep.mutate.addReaction({
      id,
      note_id: noteId,
      emoji,
      created_at: Date.now(),
    });
  };

  async function deleteNote(id: string) {
    await rep.mutate.deleteNote({ id });
  }

  const emojis = ["👍", "❤️", "😂", "🔥"];

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Notes
          </h1>
          <button
            onClick={createNote}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-200 transition-all"
          >
            + Add Note
          </button>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {notes.map((note) => {
            return (
              <div
                key={note.id}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-3"
              >
                <p
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateNote(note.id, e.currentTarget.textContent ?? "")
                  }
                  className="text-gray-700 text-sm leading-relaxed min-h-[3.5rem] rounded-lg px-2 py-1.5 outline-none cursor-text hover:bg-indigo-50 focus:bg-indigo-50 focus:ring-2 focus:ring-indigo-400 transition"
                >
                  {note.content}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-2.5">
                  <div className="flex gap-1.5 flex-wrap">
                    {emojis.map((emoji) => {
                      const count = reactions.filter(
                        (r) => r.note_id === note.id && r.emoji === emoji,
                      ).length;
                      return (
                        <button
                          key={emoji}
                          onClick={() => handleAddReaction(note.id, emoji)}
                          className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 hover:bg-indigo-100 hover:scale-110 active:scale-95 rounded-full text-sm transition-all"
                        >
                          {emoji}
                          {count > 0 && (
                            <span className="text-xs font-semibold text-indigo-600">
                              {count}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-base opacity-30 hover:opacity-100 hover:bg-red-100 rounded-md px-1.5 py-0.5 transition-all"
                  >
                    🗑
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
