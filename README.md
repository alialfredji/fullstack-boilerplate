# fullstack-boilerplate

A starter repo for a TypeScript web app with a React frontend and a Fastify backend.

- For starting a new full stack project that runs fully on your own machine.
- Lint, format, commit rules and secret scanning are set up from day one.
- The app itself is a minimal example: the frontend calls the backend health check and shows the result.

Status: work in progress. See [TASKS.md](TASKS.md) for what is done and what is not.

## Quick start

Needs Node 25 or newer.

```bash
npm install
npm run backend:dev    # backend on http://localhost:3000
npm run dev:frontend   # frontend (Vite), proxies /api to the backend
```

The frontend sends `/api` requests to `http://localhost:3000`.
Set `API_PROXY_TARGET` to point it somewhere else.

The backend reads `HOST`, `PORT` and `LOG_LEVEL` from the environment.

## Usage

Run these from the repo root:

```bash
npm run check      # Biome lint and format check
npm run format     # format all files
npm run typecheck  # typecheck backend and frontend
npm test           # run backend and frontend tests (Vitest)
npm run build      # build backend and frontend
npm run verify     # everything above plus a secret scan, same as CI
```

To run the backend with Postgres and Redis in Docker:

```bash
cd backend
docker compose up
```

The backend code does not use Postgres or Redis yet. The compose file only starts them and passes `DATABASE_URL` and `REDIS_URL`.

## What's inside

- `frontend/`: React 19, Vite, TanStack Query, Vitest and Testing Library.
- `backend/`: Fastify 5, TypeScript, Vitest. Routes: `GET /health` and `GET /api/health`.
- npm workspaces tie the two together.
- Biome for lint and format.
- Husky git hooks: commitlint on commit messages, lint-staged and secretlint before each commit, `npm run verify` before each push.
- GitHub Actions CI runs commitlint and `npm run verify`.

## Docs

- [TASKS.md](TASKS.md): audit of what is set up, partly set up or not started.
- [NOTES.md](NOTES.md): ideas and open to-dos.
- [docs/](docs/): notes on decisions, design and reviews (mostly empty for now).
