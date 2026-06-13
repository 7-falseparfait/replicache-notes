# Notes App — Real-time Collaborative Notes with Replicache

A local-first collaborative notes app built with Replicache, React, and Express. Multiple users can create, edit, react to, and delete notes in real time across different browsers.

## Project Structure

```
notes-app/
├── client/   # React + Vite + Replicache + Tailwind
└── server/   # Node.js + Express + better-sqlite3
```

## Stack

**Client**
- React 19
- Vite 5
- Replicache + replicache-react
- Tailwind CSS v3
- TypeScript

**Server**
- Node.js
- Express
- better-sqlite3 (SQLite)
- ts-node
- nodemon

## Getting Started

### 1. Start the server

```bash
cd server
npm install
npm run start      # run once
npm run dev        # run with nodemon (auto-restart on file changes)
```

Server runs on `http://localhost:3000`

### 2. Start the client

```bash
cd client
npm install
npm run dev
```

Client runs on `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/push` | Receive mutations from Replicache clients |
| POST | `/api/pull` | Return current state as a patch |
| GET | `/api/poke` | SSE endpoint — notifies clients when data changes |

## How It Works

**Push** — When a user creates, edits, or deletes a note, Replicache runs the mutator locally first (optimistic update), then sends the mutation to `/api/push`. The server applies it to SQLite and calls poke.

**Poke** — After every push, the server sends an SSE signal to all connected browsers telling them fresh data is available.

**Pull** — Each browser receives the poke and calls `/api/pull`. The server returns all notes and reactions as a patch. Replicache applies the patch to its local IndexedDB store and React re-renders.

## Database

SQLite file: `server/notes.db`

Three tables:

- `notes` — id, content, created_at
- `reactions` — id, note_id, emoji, created_at
- `replicache_clients` — client_id, last_mutation_id (tracks processed mutations per client to prevent replays)

## Features

- Create and delete notes
- Inline editable note content (click to edit, blur to save)
- Emoji reactions per note
- Real-time sync across browsers via SSE poke
- Optimistic UI — changes are instant, sync happens in the background
- Mutation deduplication — server tracks last processed mutation ID per client so replaying mutations on reconnect does not duplicate or re-delete data
