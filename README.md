# Orbit

Instagram-style social app — MERN + TypeScript. Skeleton only: every file holds a one-line comment describing what goes in it.

## Run

```bash
# backend
cd backend
cp .env.example .env   # fill in the values
npm install
npm run dev            # tsx watch on http://localhost:5000

# frontend
cd frontend
npm install
npm run dev            # http://localhost:5173 (proxies /api and /socket.io to :5000)
```

## Conventions

- Backend: CommonJS, `tsx` in dev, `tsc` to `dist/`.
- Frontend: Vite + React 19 + Tailwind 3, path-free imports (`../`), Redux Toolkit.
- File names: `<name>.controllers.ts`, `<name>.model.ts`, `<name>.routes.ts`, `<name>Slice.ts`, `use<Thing>.ts`, PascalCase components/pages.
- Session cookie name: `orbit_token`.

## Not wired yet

`frontend/src/index.css` is the only frontend file with real content (Tailwind directives). Everything else is empty on purpose — fill in as you build.
