# female:pressure

![CI](https://github.com/female-pressure/female-pressure/actions/workflows/ci.yml/badge.svg)

This iteration of the female:pressure website will allow users to sign up and manage
their account and member-profile, and admins of the site to look at and process member
applications and edit contents of the database through the admin section of the website.

## Stack

- nodejs
- react
- next
- postgres

## Project setup

The dev-container takes its configuration from the environment;
[direnv](https://direnv.net/) is recommended and a template is provided.
Follow the installation instructions for your system, then copy
the template to .envrc

```sh
cp envrc .envrc
```

now direnv should ask you to allow the configuration. if that does not happen,
make sure you have the direnv shell hook installed into your shells startup file:

```sh
# for zshell
echo 'eval "$(direnv hook zsh)"' >> ~/.zshrc
```

```sh
# for bash
echo 'eval "$(direnv hook bash)"' >> ~/.bashrc
```

### Set up the dev-container

```
./dev setup
```

### Set up the database

Load a dump of the production database into the local development
instance. You need to have access to the production server in order
to fetch the dump.

```sh
./dev seed
```

### Run the containers

```sh
./dev start
```

### Run the development server

#### frontend

```sh
./dev
```

### Check your code

```sh
./dev check
```

With server access set up (PRODUCTION_HOST, PRODUCTION_PORT, PRODUCTION_USER),
it also compares the server's schema with db/schema.sql and lists the objects
that differ.

### Test your code

```sh
./dev test
```

### Lint, fix and format files

```sh
./dev fix
```

### Find unused files, dependencies and exports

Runs [knip](https://knip.dev/) to report unused files, dependencies and exports.

```sh
./dev knip
```

### Sync dependencies

Dependencies may be updated in the project. Use the sync command to
synchronize the project dependencies with your dev-container.

```sh
./dev sync
```

## How the app works

### Member status and admin status

Every person is a row in `members`. `member_status` only moves forward, one
step at a time:

| status            | meaning                                                    |
| ----------------- | ---------------------------------------------------------- |
| `applicant`       | has applied through the join form                          |
| `approved`        | application accepted, account not created yet              |
| `admin_only`      | an admin without a public profile, invited by a superadmin |
| `member`          | has created the account                                    |
| `deceased_member` | set through `year_deceased`                                |

One exception: a regular member skips `admin_only` and goes straight from
`approved` to `member` when creating the account.

`admin_status` (`approval` < `admin` < `superadmin`) opens the admin area. Only
`admin_only` and `member` can have one. The trigger function `update_members`
enforces these rules (`db-source/f_update_members.sql`).

How long a link stays valid (email verification, create account, invite,
password reset) is set in the table `max_catalog`, which superadmins edit in
the admin area. Mails state the current validity.

### Login and sessions

1. `/member/login` takes an email address, or the old username of a member
   migrated from the old site, and a password. `POST /api/auth/login` calls the
   better-auth plugin `fp-auth` (`src/lib/auth-plugin.ts`).
2. `login()` in `src/db/models/authModel.ts` checks the password against
   `pw_hash` (bcrypt through pgcrypto). Only members above `approved` can log
   in. A wrong address and a wrong password get the same message.
3. Legacy members, those migrated from the old site's database, who have not
   verified their email address yet go to `/member/verify-email/<token>` first.
4. Otherwise a session is created: a random token in the cookie `fp-session`
   (httpOnly, sameSite lax, secure in production). The table `sessions` stores
   only its SHA-256 hash.

**Session timeout: 30 days.** When a session was last renewed more than a day
ago, `/api/auth/get-session` renews it for another 30 days, so a member who
visits at least once within 30 days stays logged in.

On every request `auth()` (`src/lib/auth-server.ts`) looks up the session and
reloads the member, so a changed role or a deleted member takes effect at
once. `src/proxy.ts` only checks that the cookie exists.

Sessions end with: logout (that session); log out other devices in the account
settings, or a password change (all other sessions); a password reset, an email
change or deleting the account (all sessions); a superadmin deleting the member
or ending their sessions in the admin area (all sessions).

### Joining

1. `/join`, step 1: what happens next; accept the faq and the code of conduct.
2. Step 2: the application form (`submitJoinForm` in `src/app/join/actions.ts`),
   checked against the zod schema and the limits in `max_catalog`. An email
   address that already belongs to someone is refused, with links to log in,
   reset the password or search. The row is created as `applicant` and shows
   under incomplete applications in the admin area.
3. A mail with a link to `/member/verify-email-redeem/<token>`. Opening it
   verifies the address; the application moves to the pending join requests.
4. An admin with `approval` or higher reviews it there. Possible existing
   members are flagged.
   - approve: status `approved`, mail with a link to `/create-account?token=…`
   - decline: the application is deleted, a mail goes out
5. `/create-account`: password and profile. Status becomes `member`; then login.

Under pending accounts, admins can resend the create-account link or revoke
the approval. The nightly maintenance job (`deployment/scripts/maintenance.sh`)
deletes applicants whose verification link expired, and approved members whose
create-account link expired, after mailing them.

Superadmins invite `admin_only` admins from the admin area. The invite mail
links to `/member/verify-email-redeem/<token>`, which leads on to
`/create-account-invite/<token>`.

### Resetting a password

1. `/member/forgot-password`: enter the email address
   (`POST /api/auth/reset-password-request`).
2. If it belongs to an account above `approved`, a random token is stored as a
   hash in `pw_reset_hash` and a mail links to
   `/member/reset-password?token=…`.
3. Otherwise the page says what applies: no such address; still an applicant;
   approved but account not created; or a legacy member, who is asked for the
   old username and then verifies the email address first.
4. `/member/reset-password` checks the link (invalid, expired) and asks for a
   new password of at least 8 characters (`POST /api/auth/reset-password`).
5. Saving the password makes `update_members` clear `pw_reset_hash`, so a link
   works only once. All of the member's sessions end, and the admin edit locks
   she holds are released. She logs in with the new password.

## Deployment

CI/CD runs on github actions. Every push runs the checks: format, lint,
typecheck, the tests including the database suites, and the browser tests,
both against a test database built from db/schema.sql and db/seed/. Pull
requests run the checks only; they are not deployed anywhere.

Every merge to main deploys to production: the checks run again, the app is
built, and ./deploy production copies the release to the server and restarts
it through monit. Before that, ./deploy production compares the server's schema
with db/schema.sql and stops if they differ (comments ignored).

Database changes come as change scripts in db/change/ (see Schema and test
data). ./deploy production runs the ones production hasn't applied yet, all in
one transaction, and records each in fp_admin.db_deployments. It compares the
new commit with the live one (REVISION in the live version folder): if only
non-app files changed (db/, tests, the test database scripts, *.md), it runs the
scripts and leaves the app alone; if the app
changed too, it uploads the new version first, shows the maintenance page while
the scripts run, then switches. The schema check then runs after the scripts.
The scripts and the output of each run are kept on the server. At the end of a
successful deploy it deletes the applied rounds' hand-over directories and their
start dump on the server; ./dev cleanup deletes the local copies.

Besides the release, ./deploy uploads the deployment folder and the static
links list to a folder on the server outside the web root. The folder
is replaced as a whole on every deploy, so nothing in it is edited on the
server. It holds the scripts cron runs (the link check and maintenance.sh)
and the maintenance pages, which the web root links to. Staging gets no scripts.

A staging deploy is manual: Actions -> deploy to staging -> Run workflow,
from any branch. It runs the same checks and build, then ./deploy staging.
The result is served at https://stage.femalepressure.net from its own
database. Nothing triggers it automatically.

See the directory .github/workflows for the details of the setup and
https://github.com/female-pressure/female-pressure/deployments for an overview of the processed actions.

### Configuration

The application is configured via environment variables set in the host system,
with secrets sourced from a separate section.

#### secrets

    APP_SECRET_KEY: RandomString
    BETTER_AUTH_SECRET: RandomString, signs the session cookies
    BETTER_AUTH_URL: same value as BASE_URL
    MAINTENANCE_SECRET: shared with maintenance.sh, which sends it as the x-maintenance-secret header
    MAIL_HOST: hetzner smtp server
    MAIL_USER: hetzner smtp user
    MAIL_PASS: hetzner smtp password

#### database connection

The database password is implied in the session of the user
running the app, read from $HOME/.pgpass

    PGHOST: localhost
    PGUSER: fp_admin
    PGDATABASE: fp_db_p
    PGOPTIONS: '-c search_path=fp_admin'

#### application settings

    NODE_ENV: production
    BASE_URL: the root URL of the deployed application. production: https://test.femalepressure.net (https://femalepressure.net after go-live), staging: https://stage.femalepressure.net
    ASSETS_DIR: absolute path of the assets doc-root behind assets.femalepressure.net, where uploaded project logos and podcast covers are written
    FEEDBACK_EMAIL: recipient of the feedback form, defaults to info@femalepressure.net

## Database Development

The development database is a clone of the database that is being developed
independently of the app, on the production server. Database dumps are released,
whenever changes to the structure are made.
In order to keep your local development database in sync, download and apply
these dumps using the dev script's **seed** command, which will download the dump
file from the server – if it does not already exist locally – then apply it over
the existing database.
Filename usually follows the pattern `2024-11-01.fp_db_p.sql` and are announced in slack.

```
./dev seed [<filename>]   # the given dump, else the newest local one, else the newest on the server
./dev seed stage [<dir>]  # a round of a database change from stage, the newest by default
```

./dev seed stage takes a hand-over directory on the server
(named like 2026-10-31_0148, one per round of a database change). If it holds no
dump yet, it asks, then dumps the stage database and its schema into it: that
freezes the round. It downloads the dump, the schema (<dir>.schema.sql) and the
round's script to db/stage/<dir>/, loads the dump,
and copies the script to db/change/<dir>_<script>. It stops if that script differs
from one already in db/change/, or if a script in db/change/ has already run on
production (recorded in fp_admin.db_deployments). Owner lines for the stage user
fp_admin_s in older dumps become the local fp_admin while loading.

### Schema and test data

db/schema.sql is the structure of the production database, dumped from the
server. db/seed/ holds anonymized test data, extracted from the local database.
Together they build the test database fp_test, which the database tests and the
browser tests run against, locally and in the github checks. Building it needs
neither server access nor member data.

```
./dev schema          # dump the server's schema to db/schema.sql
./dev schema check    # compare only, list the objects that differ (comments ignored)
./dev schema stage    # the schema frozen with the newest pending round to db/schema.sql
./dev schema check stage  # compare the live stage database with db/schema.sql
./dev seed-extract    # regenerate db/seed/ from the local database
./dev rehearse        # run the pending scripts in db/change/ on a fresh copy of production
                      # and compare the result with the local database (the stage state)
./dev cleanup         # after a deploy: delete the applied rounds' db/stage/<dir>/, their
                      # scripts in db/change/ and the rehearsal (and any hand-over
                      # directories the deploy left on stage); asks first
./dev test-db         # recreate fp_test from db/schema.sql + db/seed/
./dev test-db run     # the same, then run all tests against it
```

When the structure changes on the server:

1. ./dev schema, then check git diff db/schema.sql
2. if tables changed: ./dev seed, then ./dev seed-extract, check git diff db/seed/
3. ./dev test-db run, fix what fails
4. commit

### Browser tests

```
./dev e2e [playwright arguments]
```

Recreates fp_test, builds the app against it on port 3001, beside the dev
server, and runs the playwright tests in e2e/ in their own container. Mails are
only logged. To run one file: ./dev e2e e2e/auth.spec.ts

### Schema snapshot

The `db-source/` directory holds a readable snapshot of the database objects
(functions, procedures, triggers, views, materialized views, enums and tables),
one SQL file per object. It is meant for reference and diffing only, not as a way
to apply changes.

Regenerate it with the dev script's **db-export** command:

```
./dev db-export
```

This reads the **local** development database inside the dev-container, so the
snapshot reflects whatever your local database currently holds. Seed or apply your
changes locally first (see **seed** above) if you want the snapshot to match
production.

### Triggers

The update_members function guards data entry and updates to the members table. It raises
exceptions on certain error conditions, which can be useful to inspect.
In order to see the code of update_members, enter the postgres shell and show
the functions source code with the **\sf** shell command.

```
./dev psql

fp_db_p-# \sf update_members
```

Since the functions source code is more than a few lines, it's helpful to write
it to a file and open it in your favourite editor.
To accomplish that, set the output to a file, show the functions source
code and set the output back to stdout.

```
fp_db_p-# \o db/update_members.sql
fp_db_p=# \sf update_members
fp_db_p-# \o
```
