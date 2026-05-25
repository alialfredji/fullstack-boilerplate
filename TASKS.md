# Tasks

> Audit of NOTES.md against the actual repo state. Updated 2025-05-25.

Legend: `[x]` done, `[~]` partially done / scaffolded but not wired, `[ ]` not started.

---

## 1. General Tooling

| Status | Item | Details |
|:------:|------|---------|
| [x] | Git hooks (Husky) | pre-commit, commit-msg, pre-push all wired |
| [x] | Secretlint | `.secretlintrc.json` + `scripts/scan-secrets.mjs`, runs on staged files in pre-commit |
| [x] | Conventional Commits | `commitlint` + `@commitlint/config-conventional`, enforced in commit-msg hook and CI |
| [x] | lint-staged | Runs `biome check --write` on all staged files |
| [x] | Biome | Comprehensive config — formatter, linter, import sorting, React/test domain rules |
| [x] | CI pipeline | GitHub Actions: commitlint on PR/push + `npm run verify` |
| [x] | PR & Issue templates | `.github/pull_request_template.md`, `.github/ISSUE_TEMPLATE/issue.md` |
| [x] | npm workspaces | Root workspace with `frontend/` and `backend/` packages |

---

## 2. Frontend

| Status | Item | Details |
|:------:|------|---------|
| [x] | TypeScript | `typescript ^6.0.3`, strict mode |
| [x] | React | `react ^19.2.6` |
| [x] | Vite | `vite ^8.0.14` + `@vitejs/plugin-react`, dev proxy to backend `/api` |
| [x] | Vitest + Testing Library | jsdom environment, `@testing-library/react`, test setup file, real HTTP server tests |
| [x] | TanStack React Query | Wired in `main.tsx` with `QueryClientProvider`, used in `App.tsx` for health check |
| [x] | API client abstraction | `api/client.ts` with `buildApiUrl`, `apiFetch`, env-configurable base URL |
| [x] | Dockerfile | Multi-stage build → nginx serving static files |
| [x] | .env.example | Documents `VITE_API_BASE_URL` and `API_PROXY_TARGET` |
| [ ] | **Playwright e2e tests** | Listed in NOTES as planned. Not installed, no config, no tests |
| [ ] | **Client-side routing** | No router installed (React Router, TanStack Router, etc.). Only one page exists |
| [ ] | **Error boundary** | No React error boundary wrapping the app |
| [ ] | **Real pages / views** | Only the health-check placeholder exists. No layout, no navigation |
| [ ] | **Design system / tokens** | `index.css` has basic styles but no design tokens, color palette, or component patterns |

---

## 3. Backend

| Status | Item | Details |
|:------:|------|---------|
| [x] | Node + TypeScript | `typescript 6.0.3`, `tsx` for dev watch mode |
| [x] | Fastify | `fastify 5.8.5` |
| [x] | Biome | Shared root config applies |
| [x] | Vitest | Node environment, v8 coverage, `app.test.ts` + `config.test.ts` |
| [x] | Config system | `config.ts` handles HOST, PORT, LOG_LEVEL with validation |
| [x] | Health endpoint | `/health` and `/api/health` |
| [x] | Dockerfile | Multi-stage production build, runs as non-root `node` user |
| [~] | **Docker Compose** | File exists with Postgres 18 + Redis 8 services, healthchecks, volumes — but the app code doesn't read `DATABASE_URL` or `REDIS_URL`. It's a ready template waiting for the backend to connect |
| [ ] | **Database connection** | `config.ts` has no `DATABASE_URL` parsing. No pg driver, no connection pool |
| [ ] | **ORM / query builder / migrations** | No Drizzle, Prisma, Knex, or raw driver installed. Noted as deferred in NOTES |
| [ ] | **Redis connection** | Docker Compose defines the service but nothing in the app imports or connects to Redis |
| [ ] | **API validation / schemas** | No Zod, Typebox, Ajv, or `@fastify/type-provider-*`. Noted as deferred in NOTES |
| [ ] | **Real API routes** | Only health endpoints exist. No resource routes, no route organization pattern |
| [ ] | **CORS** | No `@fastify/cors`. Needed once frontend is deployed separately from the API |
| [ ] | **Auth / session pattern** | No auth middleware, JWT, session, or guard pattern |
| [ ] | **Error handling** | No custom error handler plugin. Fastify defaults only |
| [ ] | **Logging middleware** | Fastify logger is on but no request-id, structured context, or correlation |

---

## 4. Deployment

| Status | Item | Details |
|:------:|------|---------|
| [~] | Dockerfiles | Both frontend and backend Dockerfiles are production-ready, but no orchestration tying them together |
| [~] | Docker Compose | Backend-only. No unified compose for the full stack (frontend + backend + deps) |
| [ ] | **Deployment target decision** | NOTES lists Vercel as a question. No config, no decision recorded |
| [ ] | **Environment config per stage** | No `.env.production`, no deploy scripts, no infra-as-code |
| [ ] | **Full-stack Docker Compose** | Need a root-level compose that runs frontend + backend + postgres + redis together for local dev |

---

## 5. AI Context & Skills

| Status | Item | Details |
|:------:|------|---------|
| [x] | Claude hooks: lint-on-change | PostToolUse hook runs biome on edited files |
| [x] | Claude hooks: lint-gate | Stop hook runs project-wide lint check |
| [x] | Skill: code-discipline | Installed from `alialfredji/skills` |
| [x] | Skill: git-commit | Installed from `github/awesome-copilot` |
| [x] | Skill: research | Installed from `alialfredji/skills` |
| [x] | Skill: setup-ai-context | Installed from `alialfredji/skills` |
| [x] | Copilot instructions | `.github/copilot-instructions.md` (5 rules) |
| [ ] | **Project CLAUDE.md** | Does not exist at repo root. The `setup-ai-context` skill can generate it but hasn't been run |
| [ ] | **AGENTS.md** | Does not exist. Canonical AI context file for multi-tool support |
| [ ] | **Path-scoped rules** | No `.claude/rules/` directory. No per-module rules for frontend vs backend |
| [ ] | **TanStack conventions doc** | NOTES mentions "rules for different styles like tanstack if we introduce it" — TanStack IS introduced but no conventions are documented |

### Skills to install from `shubhamsaboo/awesome-llm-apps`

Source: https://www.skills.sh/shubhamsaboo/awesome-llm-apps — Maps to NOTES.md agent/skill wishlist.

| Status | Skill | Install | Maps to NOTES.md | What it does |
|:------:|-------|---------|-------------------|--------------|
| [ ] | `code-reviewer` | `npx skills add shubhamsaboo/awesome-llm-apps --skill code-reviewer` | reviewer | Security vulns, performance issues, correctness — prioritized findings with fix examples |
| [ ] | `debugger` | `npx skills add shubhamsaboo/awesome-llm-apps --skill debugger` | debugger | Systematic 6-step process, git bisect, binary search isolation, common bug patterns |
| [ ] | `project-planner` | `npx skills add shubhamsaboo/awesome-llm-apps --skill project-planner` | planner | WBS, dependencies, milestones, 3-point estimation, task sizing (XS–XL) |
| [ ] | `technical-writer` | `npx skills add shubhamsaboo/awesome-llm-apps --skill technical-writer` | documenter | API docs, READMEs, architecture docs. User-centered, progressive disclosure |
| [ ] | `data-analyst` | `npx skills add shubhamsaboo/awesome-llm-apps --skill data-analyst` | sql / data expert | SQL, CTEs, window functions, optimization, pandas. Relevant once Postgres is wired |
| [ ] | `visualization-expert` | `npx skills add shubhamsaboo/awesome-llm-apps --skill visualization-expert` | visual presenter | Chart selection (5 categories), dashboard design, matplotlib/plotly |
| [ ] | `decision-helper` | `npx skills add shubhamsaboo/awesome-llm-apps --skill decision-helper` | critic | Pros/Cons, Decision Matrix, Cost-Benefit, SWOT, ICE frameworks |

### Skills to install from the ecosystem (skills.sh)

Discovered via `npx skills find`. Only high-confidence picks with reputable sources and strong install counts.

**Frontend & React**

| Status | Skill | Installs | Source | Why |
|:------:|-------|:--------:|--------|-----|
| [ ] | `vercel-react-best-practices` | 425K | `vercel-labs/agent-skills` | Official Vercel React patterns — directly relevant to our React 19 + Vite frontend |
| [ ] | `frontend-design` | 457K | `anthropics/skills` | Anthropic's official frontend design skill — highest install count in the ecosystem |
| [ ] | `frontend-design` | 53.5K | `pbakaus/impeccable` | The project-installable version of the `impeccable` session skill (UI critique, polish, accessibility, motion) |
| [ ] | `design-taste-frontend` | 73.9K | `leonxlnx/taste-skill` | Design taste and visual quality judgment for frontend work |
| [ ] | `extract-design-system` | 109K | `arvindrk/extract-design-system` | Extract and scaffold a design system from existing UI — useful when building our component patterns |

**TypeScript**

| Status | Skill | Installs | Source | Why |
|:------:|-------|:--------:|--------|-----|
| [ ] | `typescript-advanced-types` | 43.3K | `wshobson/agents` | Advanced TS type patterns — useful for strict typing across frontend and backend |
| [ ] | `typescript-react-reviewer` | 7K | `dotneet/claude-code-marketplace` | TypeScript + React specific code review — targets our exact stack |

**Testing**

| Status | Skill | Installs | Source | Why |
|:------:|-------|:--------:|--------|-----|
| [ ] | `webapp-testing` | 79.2K | `anthropics/skills` | Anthropic's official testing skill — broad webapp testing guidance |
| [ ] | `playwright-best-practices` | 42.7K | `currents-dev/playwright-best-practices-skill` | Playwright best practices — needed when we add e2e tests (NOTES.md planned item) |
| [ ] | `playwright-cli` | 40.9K | `microsoft/playwright-cli` | Microsoft's official Playwright CLI integration — test generation and exploration |
| [ ] | `javascript-testing-patterns` | 13.6K | `wshobson/agents` | JS/TS testing patterns — complements our existing Vitest setup |
| [ ] | `e2e-testing-patterns` | 16.4K | `wshobson/agents` | E2E testing patterns and strategies |

**Backend & Fastify**

| Status | Skill | Installs | Source | Why |
|:------:|-------|:--------:|--------|-----|
| [ ] | `fastify-best-practices` | 2.8K | `mcollina/skills` | By Matteo Collina, Fastify's creator — authoritative patterns for our backend |
| [ ] | `neon-postgres` | 36.4K | `neondatabase/agent-skills` | Neon's Postgres skill — relevant when we wire the database layer |

**Vite & Vitest**

| Status | Skill | Installs | Source | Why |
|:------:|-------|:--------:|--------|-----|
| [ ] | `vite` | 23.6K | `antfu/skills` | By Anthony Fu (Vite core team) — authoritative Vite patterns |
| [ ] | `vitest` | 20K | `antfu/skills` | By Anthony Fu — Vitest best practices for our existing test setup |

**Accessibility & Quality**

| Status | Skill | Installs | Source | Why |
|:------:|-------|:--------:|--------|-----|
| [ ] | `accessibility` | 23.7K | `addyosmani/web-quality-skills` | By Addy Osmani (Google) — web accessibility guidance (we already hit an aria-label lint error today) |
| [ ] | `security-best-practices` | 14.1K | `supercent-io/skills-template` | General security best practices for web applications |

**Documentation & Decisions**

| Status | Skill | Installs | Source | Why |
|:------:|-------|:--------:|--------|-----|
| [ ] | `documentation-writer` | 18.9K | `github/awesome-copilot` | Documentation generation — would help populate our empty `docs/` files |
| [ ] | `documentation-and-adrs` | 3.8K | `addyosmani/agent-skills` | ADR (Architecture Decision Records) by Addy Osmani — directly relevant to our empty `docs/DECISIONS.md` |

### Session-level skills to install into the project

These are available in the current user's Claude Code session but are NOT committed to the repo. They need to be installed as project-level skills so any contributor (or CI) can use them.

| Status | Skill | What it does |
|:------:|-------|--------------|
| [ ] | `impeccable` | Frontend UI design, critique, audit, polish — covers UX review, visual hierarchy, accessibility, responsive behavior, theming, motion, micro-interactions. Install: `npx skills add pbakaus/impeccable` |
| [ ] | `ui-ux-pro-max` | UI/UX design intelligence — 50+ styles, 161 color palettes, 57 font pairings, 161 product types, 99 UX guidelines. Install: `npx skills add nextlevelbuilder/ui-ux-pro-max-skill` |

### Custom skills to build (no existing source)

These are listed in NOTES.md but have no match in any known skill repo — they need to be authored from scratch.

| Status | Skill | What it would do |
|:------:|-------|------------------|
| [ ] | `pr-description` | Auto-generate PR title + body from the branch diff and commit history |
| [ ] | `ai-readiness` | Audit a project for AI tooling coverage (CLAUDE.md, AGENTS.md, rules, hooks, skills, copilot instructions) |
| [ ] | `self-improving-agent-skills` | Meta-skill that reviews and improves other SKILL.md files based on usage patterns |
| [ ] | `doc-updater` | Automatically keep `docs/` files (DECISIONS.md, GLOSSARY.md, MEMORY.md, etc.) current as the codebase evolves |

---

## 6. Documentation

| Status | Item | Details |
|:------:|------|---------|
| [~] | docs/REVIEW.md | File exists. Contains only: "Need to populate this note for how we should do reviews, AI and human" |
| [ ] | docs/DECISIONS.md | File exists but empty |
| [ ] | docs/MEMORY.md | File exists but empty |
| [ ] | docs/GLOSSARY.md | File exists but empty |
| [ ] | docs/TRIVIAL_KNOWLEDGE.md | File exists but empty |
| [ ] | docs/FRONTEND_DESIGN.md | File exists but empty |

---

## 7. Alternative Boilerplate Variants

These are listed under "Ideas" in NOTES.md as separate future repos/branches:

| Status | Variant | Description |
|:------:|---------|-------------|
| [x] | Fullstack local | This repo — the main variant |
| [ ] | Low-code backend | Fullstack with Vercel + Supabase instead of self-hosted backend |
| [ ] | HTML-only visualizer | Small stack, everything in HTML |
| [ ] | Python setup | Python-based project boilerplate |
| [ ] | Backend-only | Fullstack minus the frontend |

---

## Suggested Priority Order

1. **AI context foundation** — Run `setup-ai-context` to generate CLAUDE.md + AGENTS.md + path-scoped rules. This makes every subsequent task easier.
2. **Database layer** — Wire Postgres in config.ts, pick a migration tool, connect docker-compose to real backend code.
3. **API validation** — Add Typebox or Zod so routes have type-safe request/response schemas.
4. **First real API route** — One resource end-to-end (route → validation → DB → response) to prove the full stack.
5. **Frontend routing** — Install a router, add layout + at least one real page.
6. **CORS + error handling** — Needed before any real cross-origin deployment.
7. **Playwright** — Set up e2e tests once there's something meaningful to test.
8. **Populate docs/** — REVIEW.md, DECISIONS.md, GLOSSARY.md with actual content.
9. **Full-stack Docker Compose** — Root-level compose for one-command local dev.
10. **Remaining AI skills** — Build out the wishlist as actual workflows emerge.
11. **Deployment** — Decide target and configure pipeline.
