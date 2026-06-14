# GharDocs

GharDocs is a full-stack document vault for Indian families. The scaffold includes a Vite + React frontend and an Express + MySQL backend contract with security middleware, upload validation, and document-centric routes.

## Structure

- `client/` React 18 + Vite + Tailwind + Framer Motion
- `server/` Express API with JWT auth, Multer upload handling, and MySQL-ready data access
- `db/` SQL schema and seed data for the core entities

## Run locally

1. Copy `.env.example` to `.env` and fill in secrets.
2. Install dependencies in both apps.
3. Start the client and server from the root scripts.

## Product direction

The front end ships with the cinematic landing page, dashboard shell, document vault screens, and the unique Indian-family-oriented design system described in the prompt.