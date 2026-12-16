# Maison de Livres

A responsive React + Vite reading community with an Express and MongoDB backend.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Copy `.env.example` to `.env` and set `MONGODB_URI`.
4. Start the backend and frontend in separate terminals:

```bash
npm run server
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Included screens

- Overview dashboard
- Personal library with search and status filters
- Add and remove books
- Update reading progress
- Reading community feed with likes
- Share a book recommendation
- Reading journal and new journal entries
- Responsive mobile navigation
- Landing, login, and sign-up pages
- Light, dark, and neon themes
- Readable public-domain previews and personal reading text

## Backend storage

Accounts, library items, posts, and journal entries are stored in MongoDB. Authentication uses expiring bearer sessions.
