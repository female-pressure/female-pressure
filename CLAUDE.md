# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This project uses a custom `./dev` script for development tasks:

- `./dev` - Start the Next.js development server with Turbopack (equivalent to `yarn dev`)
- `./dev setup` - Initial setup of dev containers and dependencies (creates .envrc, builds containers, installs dependencies)
- `./dev check` - Run format check, linting, typecheck, and tests
- `./dev knip` - Find unused files, dependencies, and exports (knip)
- `./dev test [module]` - Run tests (optionally for a specific module)
- `./dev build` - Build the application for production with Turbopack
- `./dev fix` - Format code with prettier (alias for `./dev format`)
- `./dev format` - Format code with prettier
- `./dev start` - Start docker containers
- `./dev stop` - Stop docker containers
- `./dev seed [filename]` - Load database dump from production server (auto-detects latest if not specified)
- `./dev psql` - Access PostgreSQL shell in the dev container
- `./dev shell` - Drop into a bash shell in the dev container
- `./dev sync` - Sync/install JavaScript dependencies in the dev container
- `./dev rebuild [container]` - Rebuild specific container or all containers
- `./dev migrate <command>` - Run database migrations via node-pg-migrate (create, up, down, redo)
- `./dev db-export` - Export source of database functions, procedures, types, and views to db-source/
- `./dev detect-links` - Detect the language of each link and write a review CSV to your Desktop (reads the local dev database via `scripts/detect-links-language.js`; read-only)
- `./dev deploy <target>` - Deploy to staging (production deployment via separate script)

### Direct yarn commands

- `yarn dev` - Start Next.js development server with Turbopack
- `yarn build` - Build the application with Turbopack
- `yarn start` - Start production server
- `yarn lint` - ESLint with flat config (TypeScript, React, and Next.js rules)
- `yarn typecheck` - Next.js type generation + TypeScript checking
- `yarn test` - Jest tests with Next.js configuration
- `yarn test:watch` - Jest in watch mode
- `yarn format` - Format code with prettier
- `yarn check-format` - Check code formatting without making changes
- `yarn knip` - Find unused files, dependencies, and exports
- `yarn db-export` - Export database object source code (runs `scripts/export-db-functions.js`)
- `yarn migrate:up` / `migrate:down` / `migrate:redo` / `migrate:create` - Database migrations via node-pg-migrate

## Architecture Overview

### Stack

- **Frontend**: Next.js 16.2 (App Router, Cache Components mode) with React 19.2, TypeScript, SCSS modules
- **Backend**: Next.js API routes with better-auth v1.6 authentication
- **Database**: PostgreSQL with custom models, typed queries, and triggers
- **Build Tool**: Turbopack (enabled for both dev and production builds)
- **Development**: Docker Compose with dev containers and direnv configuration
- **Validation**: Zod v4 for schemas and form validation
- **Icons**: Inline SVG icon components (`src/components/vectors/`) plus static SVGs in `/public/icons` and `/public/symbols`
- **Charts**: AmCharts5 for interactive world map visualization

### Project Structure

#### Core Application (`src/app/`)

- **App Router**: Next.js 16.2 app directory with typed routes and Cache Components enabled
- **Routes**: `/about`, `/admin` (admin-members, edit-catalogs, edit-pages, info-area, join-requests, member-updates), `/code-of-conduct`, `/create-account`, `/create-account-invite`, `/event-guidelines`, `/events`, `/faq`, `/feedback`, `/gdpr`, `/home`, `/interactive-globe`, `/join`, `/links`, `/member`, `/merch`, `/p` (profiles), `/pictures`, `/press-review`, `/projects`, `/search`
- **API Routes** (`src/app/api/`):
  - `/auth/*` - better-auth handler (`[...all]`) plus custom `login`, `logout`, `logout-all` routes
  - `/admin` - admin-only data endpoints
  - `/feedback` - User feedback submission
  - `/location-search` - Geographic location search
  - `/member` - Member data endpoints
  - `/member-follow` - Follow/unfollow functionality
  - `/member-profile` - Profile management
  - `/member-search` - Member search with filters
  - `/profile-preview` - Preview member profiles
- **Authentication**: better-auth with email/password credentials, database-backed sessions (sessionModel), and email verification
- **Database Layer**: Custom PostgreSQL connection pool in `src/db/` with environment-based configuration
- **Models** (`src/db/models/`): Domain-separated models (adminInfoModel, adminMembersModel, authModel, deletedProfileModel, eventsModel, geoModel, iconLinksModel, linksModel, maxCatalogModel, memberApplicationModel, memberCommentModel, memberModel, nameModel, podcastModel, pressReviewModel, projectsModel, pronounsCatalogModel, randomMemberModel, searchModel, sessionModel, updateSettings)
- **Components** (`src/components/`): Organized by feature (admin, faq, footer, form, globe, header, home, links, member, opensounds, p, search, shared, sitemap, vectors)

#### Database Integration

- **Connection**: PostgreSQL connection pool using environment variables (PGHOST, PGUSER, PGDATABASE, PGOPTIONS)
- **Schema**: Uses `fp_admin` schema (configured via PGOPTIONS)
- **Password**: Managed via `.pgpass` file and Docker secrets
- **Query Functions**: Custom typed `runQuery<T>()` and `runUpdateQuery()` functions in `src/db/db.ts`
- **Models**: Located in `src/db/models/` with domain-specific typed query functions
- **Custom Triggers**: Uses `update_members` database function for data validation
- **Development**: Local PostgreSQL in Docker, seeded from production dumps via `./dev seed`

#### Authentication System

- **Provider**: better-auth v1.6 with a custom `fp-auth` plugin (built-in email/password is disabled); authenticates email or legacy username + password against the members table
- **Session Management**: Database-backed sessions (see `sessionModel`) with custom user properties (memberId, role, slug)
- **Email Verification**: Custom flow with encrypted tokens using crypto utilities
- **Member System**: Role-based access (member/admin status) with custom callbacks
- **Experimental Features**: `authInterrupts` enabled for better UX during sign-in flows
- **Auth Config**: Server setup in `src/lib/` (`auth.ts`, `auth-server.ts`, `better-auth.ts`, `auth-plugin.ts`); client in `src/lib/auth-client.ts`; route handler at `src/app/api/auth/[...all]/route.ts`; custom sign-in logic in `src/db/models/authModel.ts`

### Key Conventions

#### Styling

- **SCSS Modules**: Component-specific styles using CSS modules (`.module.scss` files)
- **Global Styles**: `src/app/global.scss` for global styles and resets
- **Typography**: Custom Gravity font (regular and bold) loaded via next/font/local from `/public/fonts/`
- **Responsive**: Uses SCSS breakpoints and mixins for mobile-first design
- **Structure**: Styles located in `src/styles/` and component-level `.module.scss` files

#### Component Architecture

- **Form Components**: Reusable, validated form fields in `src/components/form/` with Zod schemas
- **Search System**: Complex filtering with location-based search and member filtering
- **Member Profile**: Comprehensive profile management, preview, and display with follow functionality
- **Map Integration**: AmCharts5 for interactive world map in `/interactive-globe`
- **Shared Components**: Common UI elements in `src/components/shared/`
- **Hooks**: Custom React hooks in `src/hooks/`

#### Database Patterns

- **Typed Queries**: Custom generic `runQuery<T>()` and `runUpdateQuery()` functions with TypeScript return types
- **Model Separation**: Domain-specific models with clear responsibilities (21 model files)
- **Validation**: Zod v4 schemas in `src/lib/validation/` (`schemas.ts`, `validators.ts`) for form and API validation
- **Error Handling**: Custom error types (AuthenticationFailure, etc.) for different error scenarios
- **Interfaces**: TypeScript interfaces in `src/interfaces/` and `src/interfaces/models/` for type safety

### Development Environment

#### Docker Setup

- **Compose File**: `.devcontainer/docker-compose.yml` defines two services: `app` and `db`
- **Node Version**: v24.14.0, pinned consistently via `.nvmrc`, the Dockerfile `NODE_VERSION` arg, and the CI workflow
- **App Container**: Node.js development environment with workspace mounted at `/workspace`
- **DB Container**: PostgreSQL with persistent volume (`db-data`) and health checks
- **Secrets**: Database password managed via Docker secrets (`db/password.txt`)
- **Environment Variables**: Configured via `.envrc` (managed by direnv) including DATABASE_HOST, DATABASE_PORT, DATABASE_USER, DATABASE_DB, APP_SECRET_KEY, AUTH_SECRET
- **Networking**: App container depends on healthy database, exposed on port 3000
- **Data Seeding**: Production dumps stored in `db/` directory, loaded via `./dev seed`

#### Testing

- **Framework**: Jest 30 with Next.js testing configuration
- **Test Environment**: jsdom for React component testing
- **Configuration**: `jest.config.ts` with Next.js integration via `next/jest`
- **Test Directory**: `__tests__/` at project root
- **Path Aliases**: `@/` maps to `src/` directory in both app and tests
- **Coverage**: V8 coverage provider configured

#### Code Quality

- **ESLint**: ESLint 9 with flat config format (`eslint.config.js`)
  - TypeScript ESLint with recommended rules
  - React plugin with jsx-runtime configuration
  - Next.js core-web-vitals rules
  - Custom rule: `no-console: 2` (error level) to prevent console statements
- **Prettier**: Version 3.8 for code formatting (configured via `.prettierrc`)
- **TypeScript**: Version 5 with strict configuration
  - Target: ES2017
  - Module resolution: bundler
  - Incremental builds enabled
  - Next.js plugin for typed routes and IDE integration
  - Custom type roots: `node_modules/@types` and `src/types`

## Important Notes

### Configuration & Environment

- **Database Connection**: Uses PostgreSQL environment variables (PGHOST, PGUSER, PGDATABASE, PGOPTIONS) and `.pgpass` file for authentication
- **Environment Management**: Direnv (`.envrc`) manages environment variables for local development
- **Secrets**: Sensitive values (APP_SECRET_KEY, AUTH_SECRET, database password) configured via environment variables and Docker secrets
- **Base URL**: Configured via BASE_URL environment variable for email links and redirects

### Key Features & Utilities

- **Email System**: Nodemailer v9 for email verification and password reset flows
- **Crypto**: Custom encryption utilities (`src/lib/crypto.ts`) for sensitive data (tokens, member IDs)
- **Search**: Advanced search functionality with location filtering and geographic queries
- **Validation**: Centralized Zod schemas in `src/lib/validation/` (`schemas.ts`, `validators.ts`, with reusable messages in `errorMessages.ts`)
- **Service Layer**: Utility functions in `src/lib/service.ts` for common operations

### Project Conventions

- **File Structure**: Strict adherence to Next.js App Router conventions
- **Typed Routes**: Enabled via `typedRoutes: true` in Next.config for type-safe navigation
- **No Console Logs**: ESLint enforces no console statements (error level)
- **Path Aliases**: Use `@/` prefix for imports from `src/` directory
- **Legacy Redirects**: Comprehensive redirect mapping in `next.config.ts` for old HTML URLs (.html → new routes)

### Production & Deployment

- **Build Output**: Standalone mode for production builds (`output: "standalone"`)
- **Turbopack**: Used in both development and production builds for faster compilation
- **Package Manager**: Yarn 1.22.21 (specified in packageManager field)
- **Deployment Script**: Separate `./deploy` script for production deployments
- **Remote Access**: Production server access required for database dumps (configured via PRODUCTION_HOST, PRODUCTION_PORT, PRODUCTION_USER)

### Public Assets

Only a small set of static assets is served locally from `/public/`. Larger media (images, PDFs, merch, uploaded project logos) now lives on the `assets.femalepressure.net` subdomain and is referenced via the `buildAssetUrl` helper (`src/lib/app.ts`, base `https://assets.femalepressure.net`).

- **Fonts**: Custom Gravity font (regular and bold) in `/public/fonts/`
- **Icons**: SVG icons in `/public/icons/`
- **Symbols**: SVG symbols in `/public/symbols/`
- **Footer**: Footer assets in `/public/footer/`
- **App icon/manifest**: `fp-main-logo.svg` and `web-app-manifest-*.png` at the `/public/` root
- **Remote assets**: Images, PDFs, merch, and uploaded project logos served from `https://assets.femalepressure.net` via `buildAssetUrl`; project-logo uploads are written to the server's assets directory (`ASSETS_DIR`, see `src/lib/projectLogo.ts`)

### Asset Subdomain (`assets.femalepressure.net`)

Large and binary media are deliberately kept out of the repository and out of `/public/`. Instead they are hosted on the `assets.femalepressure.net` subdomain and referenced through the `buildAssetUrl(filename, path?)` helper in `src/lib/app.ts`, which joins the base `https://assets.femalepressure.net` with an optional path segment and the filename. This keeps the Next.js app and the git history free of heavy media while letting pages link to it with a single helper call.

Media served from the subdomain includes project imagery (for example `images/japan/...` and `images/pussyriot/...`), uploaded project logos under `images/project-logos/...`, audio such as the opensounds tracklist (`opensounds/cd1/*.mp3`), PDF material like the FACTS survey reports and press releases, and merch images. Everything is addressed by relative path passed to `buildAssetUrl`.

Uploads flow the other way through `src/lib/projectLogo.ts`, which validates and sanitizes an uploaded logo before writing it into the assets doc-root on the server (the absolute path behind the subdomain, configured via the `ASSETS_DIR` environment variable). Sanitizing matters as defence in depth because a file served raw from the assets domain would otherwise run any active content (such as script embedded in an SVG).
