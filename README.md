# UMS API

A small REST API built with **Express 5** and **TypeScript** for the UMS Vue portfolio project.

## Requirements

- Node.js 20 or later
- npm

## Getting started

```bash
npm install
```

Copy `.env.example` to `.env` and adjust the values if needed.

```bash
npm run dev
```

The API runs at `http://localhost:3000` by default.

## Available endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Health check |

Example health-check response:

```json
{
  "status": "ok",
  "service": "ums-api",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

## Scripts

- `npm run dev` — start the development server with automatic reload
- `npm run typecheck` — check TypeScript types
- `npm run build` — compile TypeScript into `dist/`
- `npm start` — run the compiled server

## Project structure

```text
ums-api/
├── src/
│   ├── middleware/
│   │   ├── error-handler.ts
│   │   └── not-found.ts
│   ├── routes/
│   │   └── health.routes.ts
│   ├── app.ts
│   └── server.ts
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## Next steps

1. Add MongoDB Atlas and a database connection.
2. Add user registration and login with password hashing.
3. Add protected dashboard endpoints.
4. Add CRUD endpoints for the dashboard's sample data.

This starter intentionally contains no company source code or company data.
