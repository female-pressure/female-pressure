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
The scripts and the output of each run stay in ~/prod/postgres/changes/ on the
server. At the end of a successful deploy it deletes the applied rounds'
hand-over directories on stage and the batch's start dump in
~/stage/postgres/start/; ./dev cleanup deletes the local copies.

Besides the release, ./deploy uploads the deployment folder and the static
links list to ~/prod/deployment on the server, outside public_html. The folder
is replaced as a whole on every deploy, so nothing in it is edited on the
server. It holds the scripts cron runs (the link check and maintenance.sh)
and the maintenance pages, which public_html links to. Staging gets no scripts.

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

./dev seed stage takes a hand-over directory in ~/stage/postgres/ on the server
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
