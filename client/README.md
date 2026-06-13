# Client

React + Vite frontend for the notes app.

## Setup

```bash
npm install
npm run dev
```

Runs on `http://localhost:5173`. Requires the server to be running on `http://localhost:3000`.

## Key Files

| File | Purpose |
|------|---------|
| `src/replicache.ts` | Creates the Replicache instance and sets up the SSE poke listener |
| `src/mutators.ts` | All write operations — create, update, delete notes and reactions |
| `src/App.tsx` | Main UI — renders notes grid, handles user interactions |
| `src/types.ts` | Shared TypeScript types for Note and Reaction |
| `src/index.css` | Tailwind CSS directives |
