# Book Reader App

A full-stack PDF book reader application built with React, Express, and Vite.

## Architecture

- **Frontend**: React 18 + TypeScript, Vite, Tailwind CSS, Shadcn UI, wouter (routing), TanStack Query
- **Backend**: Express 5, TypeScript, tsx
- **Auth**: express-session with bcrypt password hashing
- **Storage**: JSON file-based storage (DATABASE.json for books/progress, DATABASEUSER.json for users)
- **PDF Viewing**: react-pdf

## Key Files

- `server/index.ts` — Express server entry point, serves on PORT (default 5000)
- `server/routes.ts` — API routes: auth (login/me), books (list/get), progress (get/update)
- `server/storage.ts` — JSON file storage layer (IStorage interface + JsonStorage implementation)
- `server/vite.ts` — Vite dev server integration
- `server/static.ts` — Static file serving for production builds
- `shared/schema.ts` — Zod schemas for User, Book, UserProgress
- `shared/routes.ts` — Shared API route definitions
- `client/src/` — React frontend (pages: Home, Reader; hooks: use-books, use-progress)

## Environment Variables

- `SESSION_SECRET` (required secret) — Used for express-session signing
- `PORT` — Server port (defaults to 5000)
- `NODE_ENV` — "development" or "production"

## Security

- Passwords hashed with bcrypt (cost factor 10)
- Session cookies: httpOnly, sameSite=lax, secure=true in production
- SESSION_SECRET is required at startup — server will not start without it
- DATABASE.json and DATABASEUSER.json are gitignored

## Default Credentials

- Username: `admin`
- Password: `password`

## Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
```

## Books

PDF books are served from `client/public/books/`. The default catalog references:
- `/books/sample.pdf` — "The Rebellion" by Victor Hugo
- `/books/gandhi.pdf` — "This is My Religion" by Mahatma Gandhi
