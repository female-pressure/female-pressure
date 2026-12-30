# AGENTS.md

Guidance for AI coding agents working in this repository. Claude Code reads `CLAUDE.md`, which imports this file; other tools read this file directly. Keep it short: prefer pointing at the directory to look in over listing its contents, because lists here go stale silently.

## Development Commands

This project uses a custom `./dev` script for development tasks:

- `./dev` - Start the Next.js development server with Turbopack (equivalent to `yarn dev`)
- `./dev setup` - Initial setup of dev containers and dependencies (creates .envrc, builds containers, installs dependencies)
- `./dev check` - Run format check, linting, typecheck, tests, and knip; with server access also `./dev schema check`
- `./dev knip` - Find unused files, dependencies, and exports (knip)
- `./dev test [module]` - Run tests (optionally for a specific module)
- `./dev build` - Build the application for production with Turbopack
- `./dev fix` - Format code with prettier (alias for `./dev format`)
- `./dev format` - Format code with prettier
- `./dev start` / `./dev stop` - Start or stop docker containers
- `./dev seed [filename]` - Load a production dump: the given file, else the newest local dump, else the newest on the server
- `./dev seed stage [dir]` - Load a round of a database change from a hand-over directory in `~/stage/postgres/` (newest by default): dumps the stage database and its schema (`<dir>.schema.sql`) into it if it has no dump yet (freezes the round, asks first), downloads both to `db/stage/<dir>/`, loads it, copies the script to `db/change/<dir>_<script>` and the round's optional server files (`files.sh`, `files/`) to `db/change/<dir>/`; stops if `files/` has no `files.sh`, if script or server files differ from one in `db/change/` or a script or `files.sh` there already ran on production (`fp_admin.db_deployments`). `./dev seed stage <dir> --files`: after a failed `files.sh`, takes only the fixed `files.sh` and `files/` from the hand-over directory into `db/change/<dir>/` (no dump, no load); the round's script must be recorded, its `files.sh` not, and the new `files.sh` changed and not yet in `db_deployments`
- `./dev psql` - Access PostgreSQL shell in the dev container
- `./dev shell` - Drop into a bash shell in the dev container
- `./dev sync` - Sync/install JavaScript dependencies in the dev container; run it after switching to a branch whose `package.json` differs
- `./dev rebuild [container]` - Rebuild specific container or all containers
- `./dev db-export` - Export source of database functions, procedures, types, and views to db-source/
- `./dev schema` - Dump the production schema to `db/schema.sql`
- `./dev schema check` - Compare the production schema with `db/schema.sql` without writing; lists the objects that differ. Comments (`COMMENT ON`) are ignored in every schema comparison, since they may be changed directly on production
- `./dev schema stage` - Copy the schema frozen with the newest pending round (`db/stage/<dir>/<dir>.schema.sql`, written on the server by `./dev seed stage` at the freeze) to `db/schema.sql`; rounds frozen without one: the live stage database
- `./dev schema check stage` - Compare the live stage database with `db/schema.sql`
- `./dev seed-extract` - Regenerate the anonymized fixtures in `db/seed/` from the dev db
- `./dev rehearse` - Run the scripts in `db/change/` that production hasn't applied on a fresh copy of production (`fp_rehearse`, dump in `db/rehearse/`), in one transaction with the `db_deployments` inserts, as the deploy will; then compare its structure with the local database (the stage state after `./dev seed stage`), and the catalog rows the scripts change with those the batch changed on stage (from the batch's start dump in `~/stage/postgres/start/`); if it passes, export `db-source/` from `fp_rehearse` (the batch's structure, production's comments)
- `./dev cleanup` - After a deploy: delete what the rounds recorded in `fp_admin.db_deployments` (with their `files.sh`, if any) leave behind (`db/stage/<dir>/`, their scripts and `<dir>/` folders in `db/change/`, and their hand-over directories on stage if the deploy couldn't remove them) and the rehearsal (`db/rehearse/`, `fp_rehearse`); lists it and asks first. The dumps hold real member data
- `./dev test-db` - Recreate `fp_test` from `db/schema.sql` + `db/seed/`, refresh matviews, smoke-check
- `./dev test-db run` - The same, then run all tests against `fp_test`, database suites included
- `./dev e2e [args]` - Recreate `fp_test`, build the app against it on port 3001 and run the playwright tests in `e2e/`; arguments go to playwright
- `./dev deploy <target>` - Deploy to `production` or `staging`. Not the normal path and not to be suggested: it builds from the working tree, uncommitted changes included, and runs none of the CI checks. Production deploys on merge to `main`

Raw yarn scripts are in `package.json`. Prefer `./dev`, which wraps them with the right container and environment.

## Architecture Overview

### Stack

- **Frontend**: Next.js 16 (App Router, Cache Components mode) with React 19, TypeScript, SCSS modules
- **Backend**: Next.js API routes with better-auth
- **Database**: PostgreSQL with custom models, typed queries, and triggers
- **Build Tool**: Turbopack (enabled for both dev and production builds)
- **Development**: Docker Compose with dev containers and direnv configuration
- **Validation**: Zod v4 for schemas and form validation
- **Icons**: Inline SVG icon components (`src/components/vectors/`) plus static SVGs in `/public/icons` and `/public/symbols`
- **Charts**: AmCharts5 for the interactive world map in `/interactive-globe` and the charts in the admin info area

### Project Structure

#### Core Application (`src/app/`)

- **App Router**: Next.js app directory, Cache Components enabled, typed routes on
- **Routes** mirror the directories under `src/app/`, and API routes those under `src/app/api/`. Run `ls` rather than trusting a list. Two need explaining: **`/p/[slug]`** serves member profiles, kept to one letter so urls stay short, and namespaced so a member slug can never collide with a top-level route name. **`/admin/p/[slug]`** is the admin-facing view of the same profile, and the only way to reach an `admin_only` member, because `/p/[slug]` 404s for them deliberately.
- **Authentication**: better-auth with email/password credentials, database-backed sessions (`sessionModel`), and email verification
- **Database Layer**: Custom PostgreSQL connection pool in `src/db/`, environment-based configuration
- **Models**: one file per domain in `src/db/models/`
- **Components**: organised by feature in `src/components/`

Four consequences of this Next version that older training data gets wrong:

- **`params` and `searchParams` are Promises.** Await them: `const { slug } = await params`. Ten files already do.
- **Cache Components is on.** Data access is not cached by default; opt in with `"use cache"`. Anything dynamic needs a `<Suspense>` boundary or the build fails.
- **Typed routes are on.** A mistyped `href` is a type error, not a 404. Run `./dev check` after adding or renaming a route, since it regenerates the route types.
- **`authInterrupts` is on**, which is what makes `forbidden()` / `unauthorized()` and `src/app/forbidden.tsx` work.

For anything else about Next, read the docs of the installed version in `node_modules/next/dist/docs/` first.

#### Database Integration

- **Connection**: PostgreSQL connection pool via environment variables (PGHOST, PGUSER, PGDATABASE, PGOPTIONS); password via `.pgpass` and Docker secrets
- **Schema**: `fp_admin` (configured through PGOPTIONS)
- **Query Functions**: custom generic typed `runQuery<T>()` and `runUpdateQuery()` in `src/db/db.ts`
- **Custom Triggers**: the `update_members` database function validates member writes; `db-source/` holds exported source for functions, procedures, types and views
- **Validation**: Zod v4 schemas in `src/lib/validation/` (`schemas.ts`, `validators.ts`, reusable copy in `errorMessages.ts`) for both forms and API
- **Interfaces**: TypeScript interfaces in `src/interfaces/` and `src/interfaces/models/`
- **Development**: local PostgreSQL in Docker, seeded from production dumps via `./dev seed`

#### Authentication System

- **Provider**: better-auth with a custom `fp-auth` plugin (built-in email/password is disabled); authenticates email or legacy username plus password against the members table
- **Session Management**: database-backed sessions (`sessionModel`) with custom user properties (memberId, role, slug)
- **Session shape**: declared in `src/types/better-auth.d.ts` (the `Session` / `User` module augmentations); the server-side view is `SessionUser` in `src/lib/auth-server.ts`, plus `needsRefresh` and `sessionToken`
- **Email Verification**: custom flow: verification, invite, create-account and reset links carry a random token (`createLinkToken`), the database keeps its sha256 (`hashLinkToken`, `src/lib/auth.ts`)
- **Member System**: role-based access (member/admin status) with custom callbacks
- **Experimental**: `authInterrupts` enabled for better UX during sign-in flows
- **Config**: server setup in `src/lib/` (`auth.ts`, `auth-server.ts`, `better-auth.ts`, `auth-plugin.ts`); client in `src/lib/auth-client.ts`; route handler at `src/app/api/auth/[...all]/route.ts`; custom sign-in logic in `src/db/models/authModel.ts`

### Key Conventions

#### Styling

- **SCSS Modules**: component-specific styles in `.module.scss` files
- **Global Styles**: `src/styles/global.scss`, beside the shared styles, breakpoints and mixins in `src/styles/`
- **Typography**: custom Gravity font (regular and bold) loaded via next/font/local from `/public/fonts/`
- **Responsive**: mobile-first, using the SCSS breakpoints and mixins

#### Writing User-Facing Text

Applies to everything a visitor or member can read: site copy, UI labels, buttons, tooltips, validation and error messages, and emails. The admin area counts. Code comments and git commit messages are exempt from all of it.

- **All lowercase prose**, including headings, link text and button labels. Keep casing that carries meaning: `female:pressure` (with its colon), AFAB, DIY, GDPR, proper nouns.
- **No em-dashes, anywhere.** Use a comma, a colon, a full stop, or square brackets, and restructure the sentence if it needs it.
- **Square brackets `[ ]` for asides and glosses**, not parentheses: "AFAB [assigned female at birth]". Parentheses remain normal in code comments and commit messages.
- **Contractions are fine** (don't, can't, you'll).
- **Voice**: warm, plain, non-hierarchical, DIY. Prefer repeating a noun over being clever, because much of the audience reads English as a second language.
- **Spelling** is mixed British/American across pages. Match the surrounding page; do not normalise globally.

Markup rules for `.tsx` pages:

- **Use raw `'` and `"` in JSX text, never `&apos;` / `&quot;`.** Entities break the whitespace after an inline component. `react/no-unescaped-entities` is off here deliberately. Convert old entities when you touch a file; never add new ones.
- **Never hardcode a `mailto:`.** Use `<PublicEmail className="clickLink" {...EMAILS.info} />`, or `PublicEmailText` for inline text, with a key from `EMAILS` (`@/lib/publicEmail`). This is the anti-scraping display path.
- Links use the `clickLink` class. Internal: Next `<Link scroll>`. External: add `target="_blank" rel="noopener noreferrer"`.
- Deep-link anchors: put the `id` on the `<h2>`. Global CSS has `h2[id] { scroll-margin-top: 120px; }` so anchors clear the sticky header.

How the network describes itself (the identity line, the realms it names) is decided per page and is not settled. Do not invent one; ask.

#### Component Architecture

- **Form Components**: reusable, validated form fields in `src/components/form/` with Zod schemas
- **Shared Components**: common UI elements in `src/components/shared/`
- **Hooks**: custom React hooks in `src/hooks/`

### Development Environment

#### Docker

`.devcontainer/docker-compose.yml` defines two services, `app` and `db`. The app container mounts the workspace at `/workspace` and is exposed on port 3000; it waits for the database to report healthy. The database has a persistent volume (`db-data`) and its password comes from a Docker secret at `db/password.txt`. Production dumps live in `db/` and load via `./dev seed`.

Node is pinned to v24.14.0 in three places that must stay in agreement: `.nvmrc`, the Dockerfile `NODE_VERSION` arg, and the CI workflow.

Environment variables come from `.envrc` via direnv (PGHOST, PGPORT, PGUSER, PGDATABASE, PGOPTIONS, DB_PASSWORD, APP_SECRET_KEY, BETTER_AUTH_SECRET). The app reads the `PG*` names directly, so local dev and the server describe the connection the same way.

#### Testing

Jest with `next/jest` (`jest.config.ts`), jsdom environment, V8 coverage. Tests live in `__tests__/` at the project root. The `@/` alias maps to `src/` in both app and tests. The database suites run against `fp_test` (`./dev test-db run`).

Browser tests: Playwright in `e2e/`, against a production build of the app on `fp_test` (`./dev e2e`).

#### Code Quality

ESLint 9 flat config (`eslint.config.js`) with TypeScript, React jsx-runtime, and Next.js core-web-vitals rules. Prettier for formatting (`.prettierrc`). TypeScript strict, module resolution `bundler`, incremental builds, extra type root at `src/types`.

Two rules that are deliberate and easy to trip over:

- `no-console` is an **error**. No console statements.
- `react/no-unescaped-entities` is **off** on purpose (see the markup rules above).

## Important Notes

### Configuration & Environment

- **Base URL**: `BASE_URL` is set in local dev via `.envrc`; `NEXT_PUBLIC_BASE_URL` is set per environment at build time by `./deploy`. `src/lib/app.ts` reads the first and falls back to the second. Used for email links and redirects.
- **Environment Management**: direnv (`.envrc`) for local development
- **Secrets**: APP_SECRET_KEY, BETTER_AUTH_SECRET and the database password come from environment variables and Docker secrets, never from the repository

### Key Features & Utilities

- **Email System**: Nodemailer for email verification and password reset flows
- **Crypto**: authenticated encryption (AES-256-GCM, `src/lib/crypto.ts`) for the member tokens of the legacy steps (`src/lib/verifyToken.ts`)
- **Search**: advanced search with location filtering and geographic queries
- **Service Layer**: shared helpers in `src/lib/service.ts`

### Project Conventions

- **File Structure**: strict adherence to Next.js App Router conventions
- **Path Aliases**: use the `@/` prefix for imports from `src/`
- **Naming**: camelCase for keys in app code (form data, props, state, action
  payloads, the rows components receive). snake_case only for database names:
  columns, and the row interfaces in `src/interfaces/models/` that mirror them.
  Translate at the boundary where a row enters the app or a write leaves it;
  `discloseLevelSchema` (`firstName: "first_name"`) is the pattern.
- **Legacy Redirects**: comprehensive mapping in `next.config.ts` for old HTML URLs (.html to new routes)

### Production & Deployment

- **Build Output**: standalone mode (`output: "standalone"`)
- **Turbopack**: used for both development and production builds
- **Package Manager**: Yarn (version pinned in the `packageManager` field)
- **Deployment**: the `./deploy` script, run by GitHub Actions. Production deploys on every merge to `main`; staging only when `deploy to staging` is dispatched by hand. Running `./deploy` by hand is for rollback (`./deploy production rollback`) or when Actions is unavailable, never for ordinary deploys
- **`~/prod/deployment`**: `./deploy` uploads the repo's `deployment` folder and the static links list (`staticlinks.txt`) there, outside `public_html`, and replaces the folder as a whole, so nothing in it is edited on the server. `scripts/` holds what cron runs: the link check (`scripts/linkcheck/linkcheck.sh`), `scripts/maintenance.sh` (nightly) and `scripts/account-links.sh` (hourly: expired create-account links and reminders); staging gets no `scripts/`. `maintenance-pages/` holds the two pages shown while the app is down, linked from `public_html/prod` by symlinks; stage has none, since `./deploy` shows the maintenance page on production only
- **Database changes**: change scripts in `db/change/` (`<hand-over directory>_<topic>.sql`, from `./dev seed stage`) that production hasn't recorded in `fp_admin.db_deployments` are applied by `./deploy production`, all in one transaction, each with its `db_deployments` row; scripts and the run's output go to `~/prod/postgres/changes/`; right after the transaction, each pending round with server files (hand-over: `<topic>.sql`, `files.sh`, `files/<file>.sql`, `files/<file>.sh` …; repo: `db/change/<dir>/`) gets that folder copied to `~/prod/postgres/changes/<dir>/`, where `bash -e files.sh` runs (output appended to the deploy log); `files.sh` replaces or removes files outside the deploy, is not rehearsed; a `files.sh` is pending by its own checksum, so it runs also without a pending script; on success it's kept as `changes/<dir>_files.sh` with its own `db_deployments` row and `changes/<dir>/` is removed; if it fails the deploy stops, `changes/<dir>/` stays, and a fixed `files.sh` runs with the next deploy; at the end of a successful deploy, the applied rounds' hand-over directories on stage and the start dumps in `~/stage/postgres/start/` (`<date>_<hhmm>.*.sql`) older than the newest of them are deleted (a failure there only logs). The deploy compares HEAD with the live commit (`current/REVISION`, written by every app deploy; `deploy.yml` checks out the full history for this): only non-app files changed (`non_app_paths` in `deploy`: `db/`, `db-source/`, `dev`, `__tests__/`, `e2e/`, `scripts/test-db.sh`, `scripts/extract-seed.sql`, `scripts/validate-fks.sql`, top-level `*.md`) → scripts only, app untouched (nothing at all without pending scripts); app changed too → upload, maintenance page, scripts, switch. Never edit a script in `db/change/` once its round is frozen, except one that failed on production (rolled back, never recorded): it is corrected in place and runs with the next deploy; after the deploy, `./dev cleanup` removes them
- **Schema check**: `./deploy production` compares the server's schema with `db/schema.sql` (the dump in `scripts/dump-schema.sh`, shared with `./dev schema`), before the upload or, when change scripts are pending, after them, and stops on any difference; comments are ignored. While scripts are pending, `./dev schema check` compares `db/schema.sql` with the schema frozen with the newest round (live stage if that round has none) and production with `db/schema.sql` on `main`; so stage may change once a round is frozen. Fix: `./dev schema`, `git diff db/schema.sql`, `./dev seed` + `./dev seed-extract` if tables changed, `./dev test-db run`, commit
- **Remote Access**: production server access is required for database dumps (production and stage), `./dev schema` and the schema check (PRODUCTION_HOST, PRODUCTION_PORT, PRODUCTION_USER)

### Assets

Only a small set of static files is served locally from `/public/`: the Gravity fonts (`/public/fonts/`), icons (`/public/icons/`), symbols (`/public/symbols/`), footer assets (`/public/footer/`), and the app icon and manifest at the root (`fp-main-logo.svg`, `web-app-manifest-*.png`).

Everything large or binary is deliberately kept out of the repository and out of `/public/`. It is hosted on the `assets.femalepressure.net` subdomain and referenced through `buildAssetUrl(filename, path?)` in `src/lib/app.ts`, which joins the base URL with an optional path segment and the filename. This keeps the app and the git history free of heavy media. Served that way: project imagery (`images/japan/...`, `images/pussyriot/...`), uploaded project logos (`images/project-logos/...`), audio such as the opensounds tracklist (`opensounds/cd1/*.mp3`), and PDFs including the FACTS survey reports and press releases.

Uploads flow the other way through `src/lib/projectLogo.ts`, which validates and sanitizes a logo before writing it into the assets doc-root on the server (the absolute path behind the subdomain, set via `ASSETS_DIR`). Sanitizing matters as defence in depth: a file served raw from the assets domain would otherwise run any active content it carried, such as script embedded in an SVG.
