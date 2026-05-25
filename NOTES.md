
# Tasks

See **TASKS.md** for the full audit with status tracking.

- [ ] Add and update AI context files like CLAUDE.md, AGENTS.md, copilot-instructions.md
- [ ] CI/CD for different purposes
- [ ] Feature test frontend with Cloudflare Pages, integrate with GitHub Actions
- [ ] VSCode settings.json for recommended extensions


# NOTES

# Ideas

Setup several boilerplates
- [x] One fullstack and everything local — **this repo**
- [ ] One fullstack but with low-code backend like Vercel and Supabase
- [ ] One small stack only html visualizer and everything in html
- [ ] One for python setup
- [ ] One fullstack only backend

- [x] Github hooks — Husky pre-commit, commit-msg, pre-push

# general

- [x] Git hooks (pre-commit) — Husky + lint-staged + secretlint
- [x] secretlint — `.secretlintrc.json` + `scripts/scan-secrets.mjs`
- [x] commit conventional — commitlint + `@commitlint/config-conventional`
- [ ] CI/CD for different purposes — basic CI exists (`ci.yml`), needs expansion
- [ ] Feature test frontend with Cloudflare Pages, integrate with GitHub Actions
- [ ] settings.json for VSCode for extensions to install for seamless experience

# AI related

- [x] Hooks for linting after edit etc — `lint-on-change.sh` (PostToolUse), `lint-gate.sh` (Stop)
- [ ] Rules for different styles and ways in the project. Like tanstack if we introduce it — TanStack React Query IS installed but no conventions documented yet
- [x] AI context setup — `setup-ai-context` skill installed
- [ ] Pragmatic context setup — CLAUDE.md and AGENTS.md still need to be generated

### Installed skills
- [x] `code-discipline` — from `alialfredji/skills`
- [x] `git-commit` — from `github/awesome-copilot`
- [x] `research` — from `alialfredji/skills`
- [x] `setup-ai-context` — from `alialfredji/skills`

### Skills to add from `shubhamsaboo/awesome-llm-apps`
Source: https://www.skills.sh/shubhamsaboo/awesome-llm-apps
- [ ] `code-reviewer` → reviewer (security vulns, performance, correctness)
- [ ] `debugger` → debugger (systematic 6-step root cause analysis)
- [ ] `project-planner` → planner (WBS, dependencies, milestones, estimation)
- [ ] `technical-writer` → documenter (API docs, READMEs, architecture docs)
- [ ] `data-analyst` → sql/data expert (SQL, CTEs, window functions, optimization)
- [ ] `visualization-expert` → visual presenter (chart selection, dashboard design)
- [ ] `decision-helper` → critic (SWOT, decision matrix, ICE frameworks)

### Skills to add from the ecosystem (skills.sh)
Frontend & React:
- [ ] `vercel-labs/agent-skills@vercel-react-best-practices` (425K installs) — official Vercel React patterns
- [ ] `anthropics/skills@frontend-design` (457K installs) — Anthropic's official frontend design
- [ ] `pbakaus/impeccable@frontend-design` (53.5K installs) — UI critique, polish, accessibility, motion
- [ ] `leonxlnx/taste-skill@design-taste-frontend` (73.9K installs) — design taste and visual quality
- [ ] `arvindrk/extract-design-system@extract-design-system` (109K installs) — extract/scaffold design systems

TypeScript:
- [ ] `wshobson/agents@typescript-advanced-types` (43.3K installs) — advanced TS type patterns
- [ ] `dotneet/claude-code-marketplace@typescript-react-reviewer` (7K installs) — TS + React code review

Testing:
- [ ] `anthropics/skills@webapp-testing` (79.2K installs) — broad webapp testing guidance
- [ ] `currents-dev/playwright-best-practices-skill@playwright-best-practices` (42.7K installs) — Playwright patterns
- [ ] `microsoft/playwright-cli@playwright-cli` (40.9K installs) — Microsoft's Playwright CLI integration
- [ ] `wshobson/agents@javascript-testing-patterns` (13.6K installs) — JS/TS testing patterns
- [ ] `wshobson/agents@e2e-testing-patterns` (16.4K installs) — e2e testing strategies

Backend & Fastify:
- [ ] `mcollina/skills@fastify-best-practices` (2.8K installs) — by Matteo Collina, Fastify's creator
- [ ] `neondatabase/agent-skills@neon-postgres` (36.4K installs) — Postgres patterns

Vite & Vitest:
- [ ] `antfu/skills@vite` (23.6K installs) — by Anthony Fu, Vite core team
- [ ] `antfu/skills@vitest` (20K installs) — by Anthony Fu, Vitest best practices

Accessibility & Quality:
- [ ] `addyosmani/web-quality-skills@accessibility` (23.7K installs) — by Addy Osmani, web a11y
- [ ] `supercent-io/skills-template@security-best-practices` (14.1K installs) — web security

Documentation & Decisions:
- [ ] `github/awesome-copilot@documentation-writer` (18.9K installs) — documentation generation
- [ ] `addyosmani/agent-skills@documentation-and-adrs` (3.8K installs) — ADRs, by Addy Osmani

Session skills to make project-level:
- [ ] `impeccable` — install via `npx skills add pbakaus/impeccable`
- [ ] `ui-ux-pro-max` — install via `npx skills add nextlevelbuilder/ui-ux-pro-max-skill`

### Custom skills to build (no existing source)
- [ ] `pr-description` — auto-generate PR title + body from branch diff
- [ ] `ai-readiness` — audit project for AI tooling coverage
- [ ] `self-improving-agent-skills` — meta-skill to review/improve SKILL.md files
- [ ] `doc-updater` — keep docs/ files current as codebase evolves

# Frontend setup

- [x] Typescript — `typescript ^6.0.3`, strict mode
- [x] React — `react ^19.2.6`
- [x] Vite — `vite ^8.0.14` + `@vitejs/plugin-react`, dev proxy to backend
- [x] Testing: Vitest with Testing Library for component tests
- [ ] Playwright for end-to-end browser flows later
- [ ] Client-side routing (React Router or TanStack Router)
- [ ] Error boundary
- [ ] Design system / component tokens
- [ ] Real pages/views beyond the health-check placeholder

- [ ] Vercel deployment? Other ways of deployments
- [ ] supabase backend?

# Backend setup

- [x] Node
- [x] Typescript — `typescript 6.0.3`
- [x] biome — comprehensive config with formatter, linter, import sorting, React/test domains
- [x] fastify — `fastify 5.8.5`
- [x] Testing: Vitest in Node environment with Fastify inject route tests
- [x] Dockerfile: backend production image builds plain Node output from npm workspace
- [ ] Zod typing for APIs — not installed yet, noted as deferred
- [ ] CORS (`@fastify/cors`)
- [ ] Auth / session pattern
- [ ] Error handling plugin
- [ ] Real API routes beyond health check

Deferred backend decisions:
- [ ] Database/ORM/migrations until the first real data model exists — docker-compose has Postgres 18 + Redis 8 templated but backend code doesn't connect
- [ ] Docker Compose until Postgres or another dependent service is wired — template exists but not functional
- [ ] API schemas/validation until the first non-trivial API route
- [ ] Deployment target/runtime configuration

# no code backend

- [ ] Vercel
- [ ] Supabase
