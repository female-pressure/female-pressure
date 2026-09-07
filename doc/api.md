# API reference

Internal reference for the route handlers under `src/app/api`. These endpoints are consumed by the application's own frontend, not published as a public API. The source of truth is always the route handlers and their Zod schemas; this file is a map, not a contract, so keep payload detail in the code and use this to see what exists and who may call it.

Last reconciled with the code: 2026-08-11.

## authentication model

Authentication uses **better-auth** with a custom `fp-auth` plugin (`src/lib/auth-plugin.ts`) that authenticates against the members table and creates database-backed sessions. The session is an opaque `fp-session` httpOnly cookie mapped to a row in the sessions table. There is no OAuth and no JWT.

Server code reads the session via `auth()` in `src/lib/auth-server.ts`, which returns `{ user: { memberId, role, isAdmin, slug } }` or `null`. Three access tiers appear below:

- **public** — no session required.
- **session** — any logged-in member (`session.user` present).
- **admin** / **superadmin** — logged-in member whose role clears the required admin level (`hasAdminLevel` / `requireSuperadmin`).

Login flows through `POST /api/auth/login`, which wraps the plugin's `sign-in/fp` endpoint and sets the cookie. `/member/*` and `/admin/*` pages are additionally gated at the edge by `src/proxy.ts`.

## auth endpoints

| method | path | auth | purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | public | authenticate with email or legacy username + password; sets `fp-session`. returns `{ redirectTo }` instead if the email is unverified |
| GET | `/api/auth/get-session` | session | return the current session (rolling refresh); clears the cookie if the session is invalid |
| POST | `/api/auth/logout` | session | end the current session |
| POST, DELETE | `/api/auth/logout-all` | session | end all of the member's sessions. an admin may pass `memberId` to log out another user |
| POST | `/api/auth/reset-password-request` | public | start a password reset by email; also detects legacy accounts |
| POST | `/api/auth/reset-password` | public (token) | set a new password with a valid token (min 8 chars) |
| POST | `/api/auth/old-login-reset-password-request` | public (token) | reset path for legacy username accounts |
| POST | `/api/auth/verify-email-request` | public (token) | request/redeem email verification; requires GDPR consent, hash valid 60 min |
| GET, POST | `/api/auth/[...all]` | mixed | better-auth catch-all; exposes the plugin endpoints (`sign-in/fp`, `sign-out/fp`, `sign-out-all/fp`) |

## member and content endpoints

| method | path | auth | purpose |
| --- | --- | --- | --- |
| GET | `/api/member/random` | public | a random member profile for the showcase |
| GET | `/api/member-profile` | public | icon-link catalog used on profiles |
| POST | `/api/member-follow/{slug}` | session | follow a member by slug |
| DELETE | `/api/member-follow/{slug}` | session | unfollow a member by slug |
| GET | `/api/profile-preview` | session | preview a profile at a given access level (`self` / `member` / `public`) |
| PUT | `/api/member/set-disclose-level` | session | member sets their own profile disclosure level; blocked while an admin holds the edit lock |
| POST | `/api/feedback` | public | send a feedback email |

## search endpoints

| method | path | auth | purpose |
| --- | --- | --- | --- |
| POST | `/api/member-search` | public | member search. needs a term (min 2 chars) or at least one filter; capped at 10,000 results. a session enables the `followed` ordering |
| POST | `/api/location-search` | public | geographic location search. term min 2 chars, max 25 results |

Filters on member search: `term`, `genreCategoryFilters[]`, `genreFilters[]`, `workfieldFilters[]`, `locationFilters` (`[continents[], countries[], cities[]]`), plus `offset`, `limit`, `order`.

## admin endpoints

All require an admin session unless marked superadmin. Page-level admin sections are also guarded by `requireAdminLevel` in their layouts.

| method | path | auth | purpose |
| --- | --- | --- | --- |
| POST, PUT, DELETE | `/api/admin/events` | admin | manage events |
| POST, PUT, DELETE | `/api/admin/links` | admin | manage links |
| POST, PUT, DELETE | `/api/admin/link-categories` | superadmin | manage link categories |
| POST, PUT, DELETE | `/api/admin/press-review` | admin | manage press-review entries |
| POST, PUT, DELETE | `/api/admin/projects` | admin | manage projects |
| POST | `/api/admin/podcast` | admin | create a podcast entry |
| PUT, DELETE | `/api/admin/podcast/{number}/{isSpecial}` | admin | update or delete a podcast episode |
| POST | `/api/admin/podcast/fetch` | admin | fetch podcast metadata from the source |
| GET | `/api/admin/join-requests` | admin | list pending join requests |
| POST | `/api/admin/join-requests/{memberId}/approve` | admin | approve an applicant |
| POST | `/api/admin/join-requests/{memberId}/decline` | admin | decline an applicant |
| DELETE | `/api/admin/join-requests/{memberId}` | admin | delete a join request |
| POST | `/api/admin/mailing-list-requests/{memberId}/complete` | admin | mark a mailing-list request complete |
| GET | `/api/admin/member-search` | admin | member search for admin views |
| GET | `/api/admin/member/{memberId}` | admin | member detail for admin views |
| GET, POST | `/api/admin/member/{memberId}/comment` | admin | read or add an admin comment on a member |
| GET, POST, DELETE | `/api/admin/member/{memberId}/lock` | admin | read, acquire, or release the admin edit lock on a member |
| PUT | `/api/admin/set-disclose-level` | superadmin | set a member's disclosure level as an admin |

## conventions

- Inputs are validated with Zod (`src/lib/validation`, `src/lib/zod.ts`); malformed bodies return 400 with the flattened error.
- Queries are parameterized (`runQuery` / `runUpdateQuery` in `src/db/db.ts`).
- Common statuses: 200 ok, 400 invalid input, 401 not authenticated, 403 not authorized, 404 not found, 500 server error.
- The result caps (10,000 members, 25 locations) are output limits, not rate limiting; there is no request rate limiting in these handlers.
