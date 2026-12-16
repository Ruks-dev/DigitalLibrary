# Maison de Livres

A responsive React + Vite reading community with an Express and MongoDB backend.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Configure the backend environment. Copy `.env.example` to `.env` and set `MONGODB_URI` for your MongoDB server.
4. Start the API and frontend in separate terminals:

```bash
npm run server
```

```bash
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173). The API listens on port 5000 by default.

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

## API configuration

The Vite frontend reads its API URL and request timeout from `.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_API_TIMEOUT=10000
```

The same `.env` file configures the API through `PORT`, `CLIENT_ORIGIN`, `MONGODB_URI`, and `MONGODB_DATABASE`. Passwords are stored as salted scrypt hashes; protected API requests use expiring bearer sessions.

## API routes

- `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `GET/POST /api/books`, `PATCH/DELETE /api/books/:id`
- `GET/POST /api/posts`, `POST /api/posts/:id/like`
- `GET/POST /api/journal`
- `GET /api/health`

Books and journal entries are private to the signed-in user. Community recommendations and likes are shared across users.
