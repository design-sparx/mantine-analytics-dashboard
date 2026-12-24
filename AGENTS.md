# AGENTS.md — Mantine Analytics Dashboard

## Package manager

- Lockfile is `pnpm-lock.yaml`. Use `pnpm`, not npm/yarn, even though README and CI workflows reference npm/yarn.

## Commands

```bash
pnpm dev             # localhost:3000, React Compiler enabled
pnpm build           # next build
pnpm start           # next start
pnpm lint            # next lint
pnpm prettier        # prettier . --write
pnpm storybook       # port 6006
pnpm build-storybook
pnpm changeset:add   # add a changeset before PRs
pnpm generate:component Foo [basic|interactive|table|card]
```

- There is no test runner. `"test": ""` in package.json and `.husky/pre-commit` runs `npm test` (no-op).
- `lint-staged` is configured in package.json but NOT wired to husky — Prettier does not run on staged files automatically.
- `pnpm generate:component` is buggy: it writes to `./components/` instead of `./src/components/`. Verify paths and move files manually.

## Architecture

- Single Next.js 16 app (not a monorepo). App Router in `src/app/`.
- Mock API routes in `src/app/api/*/route.ts` read JSON from `public/mocks/*.json` and return:
  `{ succeeded, data, errors: string[], message }` (no `timestamp`; `errors` is `string[]`, not the `IApiError[]` in `src/types/api-response.ts`).
- `middleware.ts` is at the project root (not `src/app/`). It is a no-op — all routes are public.
- Provider nesting: `SystemNotificationsProvider` → `ThemeProvider`.
- SystemNotificationsProvider loads the latest announcement from `public/system-announcements.json` and persists dismissed IDs in `localStorage` (`system-notifications`). If every loaded announcement is already dismissed, it clears old dismissals and retries so genuinely new announcements surface.
- Theme is static: layout defaults are fixed in `src/layouts/Main/MainLayout.tsx`; no dynamic theme customizer or localStorage theme persistence.
- Single fetch idiom: `useApiGet` for GET, `useApiWrite` for POST/PUT/DELETE. All endpoint paths come from `src/routes/api.ts`; never hardcode `/api/...` strings.
- Server components never fetch the app's own `/api` routes over HTTP, and there is no `NEXT_PUBLIC_API_URL`. Read fixtures directly with `loadMock` (never throws, returns `{ data, error }`) or `readMock` from `src/lib/api/mock-route.ts`, or `mockStore` for by-id reads. Client components use `useApiGet`/`useDashboardResource`.
- Dead hook file `src/lib/hooks/useApi.ts` has been removed. The remaining convenience hooks live in `src/lib/hooks/useApiGet.ts` for GET and `src/lib/hooks/useApiWrite.ts` for writes.

## Paths & imports

- `@/` → `src/`
- `@public/*` → `public/*`
- Never hardcode route strings; import from `src/routes/index.ts` (e.g. `PATH_APPS.invoices.invoice_details(id)`).

## Component conventions

- One component per directory under `src/components/<kebab-case>/` with an `index.ts` re-export.
- Register new components in `src/components/index.ts`.
- Shared bases: `BaseTable` (`mantine-datatable` wrapper) and `BaseCard` (`Paper` wrapper).
- Client components must have `'use client'` at the top.
- Server component pitfalls (`page.tsx` / `layout.tsx` without `'use client'`). Mantine components are client components, so across the RSC boundary:
  - Compound statics are `undefined`: use `GridCol`, not `Grid.Col` ("Element type is invalid ... got: undefined").
  - Functions cannot be passed as props: `component={Link}` fails ("Functions cannot be passed directly to Client Components"). Put the element in a small `'use client'` component next to the page (see `src/app/dashboard/default/ViewAllTasksButton.tsx`).
  - Both are guarded by `src/test/mock-loader.test.ts`.

## Style & formatting

- Prettier: `semi: true`, `singleQuote: true`, 2-space indent (`.editorconfig` matches).
- PostCSS: `postcss-preset-mantine` + `postcss-simple-vars` with custom breakpoint overrides.
- `next.config.js`: `reactCompiler: true`, `trailingSlash: false`.
- `src/app/globals.css` no longer contains theme-customizer CSS variables, theme transition animations, compact-mode utilities, or gradient-primary variants. Base `.surface-*` classes now rely on Mantine CSS variables instead of custom theme customizer properties.

## Auth

- Auth pages exist but middleware does not enforce auth. Demo credentials: `demo@example.com` / `demo123`.
- Demo mode (decided in #178): mock write routes (POST/PUT/DELETE) are intentionally unauthenticated. Writes change only the in-process cache in `mockStore` and never persist to `public/mocks`, so they are not a data-integrity risk. Do not add a real datastore behind `mockStore` without enforcing auth on the write handlers first; `mock-store.test.ts` pins the no-persistence behaviour.

## CI / release

- `pnpm changeset:add` is required for PRs; release PR is created automatically on push to `main`.
- Changeset bump type defaults to `patch`; use `minor` only for intentional backward-compatible features, and `major` for breaking changes.
- Chromatic deploys Storybook on PR/push to `main`.

## Known inconsistencies to avoid

- None currently.

## ECC Integration

This project uses ECC-inspired standards for AI-assisted development across Claude Code, OpenCode, Codex, and Kilo.

### Universal standards

- Prefer immutable updates; never mutate existing state or props.
- Keep functions small and files focused; treat 800 lines as a soft ceiling.
- Handle errors explicitly; never silently swallow failures.
- Validate inputs at system boundaries; never trust external data.
- Before commit: no hardcoded secrets, no debug statements, no unsafe HTML/URL handling.
- Aim for 80% test coverage on new code; write tests before implementation when practical.
- Run `pnpm lint` and `pnpm prettier` before pushing.

### Agent-specific guidance

- Claude Code: additional always-loaded rules live in `.claude/rules/ecc/`. Workflow skills live in `.claude/skills/`. Project memory lives in `.claude/memory/`.
- Kilo: workflow skills live in `.kilo/skills/`. Project memory lives in `.kilo/memory/`.
- OpenCode: lightweight mirrored rules live in `.opencode/rules/ecc/`. Mirrored skills live in `.opencode/skills/`. Project memory lives in `.opencode/memory/`.
- Codex: lightweight mirrored rules live in `.codex/rules/ecc/`. Mirrored skills live in `.codex/skills/`. Project memory lives in `.codex/memory/`.

### Skills

Recommended skill stubs:

- `tdd-workflow` — test-driven development workflow
- `security-review` — security checklist for commits and PRs
- `react-testing` — React Testing Library guidance
- `react-performance` — React/Next.js performance optimization
- `frontend-patterns` — general frontend architecture
- `react-patterns` — React 19 / App Router patterns
- `design-system` — Mantine design system consistency

### Memory

Use the memory files to preserve learnings, decisions, and patterns across sessions:

- Read the relevant memory files at the start of a session when continuing prior work.
- Append new learnings, decisions, and patterns after meaningful work.
- Do not rewrite history; treat memory files as append-only logs.

Source of truth for standards: `AGENTS.md` first, then `.claude/rules/ecc/`. The OpenCode and Codex rule directories are mirrors; update `.claude/rules/ecc/` first, then mirror.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
