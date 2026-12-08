# female:pressure

This iteration of the female:pressure website lets users sign up and manage their
account and member-profile, and lets admins of the site look at and process member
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

The database tests run against the test database fp_test:

```sh
./dev test-db run
```

The browser tests (Playwright) run against a production build:

```sh
./dev e2e
```

### Format files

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
password reset, old username check) is set in the table `max_catalog`, which
superadmins edit in the admin area. Mails state the current validity.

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
deletes applicants whose verification link expired; the hourly job
(`deployment/scripts/account-links.sh`) deletes approved members whose
create-account link expired, with a mail. When an expired
address is used on the forgot-password page or the join form before that, the
app does the same at once, so the address can apply again.

Shortly before the create-account link expires (`max_catalog`
`create_account_reminder`), the nightly job sends one reminder with a new link,
valid for the full period again. The reminder is recorded in `log` (reason
`create_account_reminder`), so it goes out only once.

Superadmins invite `admin_only` admins from the admin area. The invite mail
links to `/member/verify-email-redeem/<token>`, which leads on to
`/create-account-invite/<token>`.

### Resetting a password

1. `/member/forgot-password`: enter the email address
   (`POST /api/auth/reset-password-request`).
2. An address that belongs to no one gets "no account with this address". For
   any other address the page only says that an email was sent, so it doesn't
   reveal the status. The mail says what applies:
   - an account above `approved`: a random token is stored as a hash in
     `pw_reset_hash`, and the mail links to `/member/reset-password?token=…`
   - a legacy member: a link to `/member/legacy-reset/<token>`, valid for the
     time set in `max_catalog` and only until her email address is verified.
     There she enters her old username, then gives the privacy consent and
     chooses a new password; this verifies the address the mail went to. Wrong
     usernames are rate limited per IP address and per member.
   - an applicant who hasn't verified the address yet: a reminder to finish the
     application with the verification link sent earlier, and how long it is
     still valid; an invited admin: the same for the invitation link
   - an applicant who has verified it: her application is being reviewed
   - approved, account not created: a reminder to create the account with the
     link sent earlier, and how long it is still valid
   - an expired link: a mail saying so; the app then does what the nightly job
     would do (see Joining)
   - someone's new address, not verified yet: a reminder to verify it, or to
     use the previous one
3. Requests are rate limited per IP address and per email address, and so is
   the join form.
4. `/member/reset-password` checks the link (invalid, expired) and asks for a
   new password of at least 8 characters (`POST /api/auth/reset-password`).
5. Saving the password makes `update_members` clear `pw_reset_hash`, so a link
   works only once. All of the member's sessions end, and the admin edit locks
   she holds are released. She logs in with the new password.

## Deployment

GitHub Actions runs the checks on every push: format, lint, typecheck, the
tests including the database suites, and the browser tests, against a test
database built from db/schema.sql and db/seed/. Pull requests are only checked.

Every merge to main deploys to production after the checks. Change scripts in
db/change/ that production hasn't applied run in one transaction, and the
deploy stops if the server's schema then differs from db/schema.sql. If only
files outside the app changed (database files, tests, dev tooling, documentation),
the app is left alone.

Staging is deployed by hand: Actions -> deploy to staging -> Run workflow, from
any branch. It is served at https://stage.femalepressure.net from its own
database.

The details are in .github/workflows/ and the ./deploy script the workflows run.

### Configuration

The application is configured via environment variables set in the host system,
with secrets sourced from a separate section.

#### secrets

    APP_SECRET_KEY: RandomString
    BETTER_AUTH_SECRET: RandomString, signs the session cookies
    BETTER_AUTH_URL: same value as BASE_URL
    MAINTENANCE_SECRET: shared with account-links.sh, which sends it as the x-maintenance-secret header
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
    BASE_URL: the root URL of the deployed application. production: https://femalepressure.net, staging: https://stage.femalepressure.net
    ASSETS_DIR: absolute path of the assets doc-root behind assets.femalepressure.net, where uploaded project logos and podcast covers are written
    FEEDBACK_EMAIL: recipient of the feedback form, defaults to info@femalepressure.net

## Database Development

The local database is loaded from a dump of production, or of stage during a
database change. Changes to the structure are made on stage and reach
production as change scripts in db/change/, which the deploy applies.

db/schema.sql is the structure of the production database. db/seed/ holds
anonymized test data. Together they build the test database fp_test, which the
database tests and browser tests run against, locally and in CI.

db-source/ holds a readable snapshot of the database objects, one file per
object, for reference only.

For the commands, see ./dev help.
