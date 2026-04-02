<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

**Product**: MediFlow — a front-end-only medication management/dose-tracking web app (Next.js 16 + React 19 + Tailwind CSS v4). All data is hardcoded; no database, API, or authentication required.

**Package manager**: npm (lockfile: `package-lock.json`).

**Key commands** (see `package.json` `scripts`):
- `npm run dev` — starts dev server on `http://localhost:3000`
- `npm run build` — production build
- `npm run lint` — runs ESLint 9

**Caveats**:
- Next.js 16.2.0 is used; read `node_modules/next/dist/docs/` before making code changes (per AGENTS.md header).
- Tailwind CSS v4 is configured via `@tailwindcss/postcss` (not the older `tailwind.config.js` approach).
- No `.env` file is needed; there are no environment variables or external service dependencies.
