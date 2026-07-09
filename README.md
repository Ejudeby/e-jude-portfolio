# E Jude — Portfolio

A personal portfolio site built with TanStack Start (React), TypeScript, Tailwind CSS, and shadcn/ui components.

## Getting started

1. Install [Node.js](https://nodejs.org) (v18 or newer).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the URL printed in the terminal (usually http://localhost:3000).

## Available scripts

- `npm run dev` — start the local dev server with hot reload
- `npm run build` — build for production (output in `dist/`)
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
- `npm run format` — format code with Prettier

## Project structure

- `src/routes/` — pages (file-based routing via TanStack Router). `index.tsx` is the whole one-page portfolio.
- `src/components/ui/` — shadcn/ui components
- `src/lib/` — utilities and server error-handling helpers
- `src/styles.css` — global styles / Tailwind
- `public/` — static assets (favicon, etc.)
