# female:pressure

![CI](https://github.com/female-pressure/female-pressure/actions/workflows/ci.yml/badge.svg)

This iteration of the female:pressure website will allow users to sign up and manage
their account and member-profile and admins of the site to look at and deal with members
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
cat 'eval "$(direnv hook zsh)"' >> ~/.zshrc
```

```sh
# for bash
cat 'eval "$(direnv hook bash)"' >> ~/.bashrc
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

### Lint, fix and format files

```sh
./dev fix
```

## Deployment

There is a CI/CD pipeline built on github actions, triggered by a
push to any branch, automatically producing a production build and
a subsequent deployment to staging.

See the directory .github/workflows for the details of the setup and
https://github.com/female-pressure/female-pressure/deployments for an overview of the processed actions.


### Configuration

The application is configured via environment variables set in the host system,
with secrets sourced from a separate section.

#### secrets

    APP_SECRET_KEY: RandomString
    AUTH_SECRET: RandomString https://authjs.dev/guides/environment-variables
    AUTH_TRUST_HOST: https://authjs.dev/getting-started/deployment#auth_trust_host
    AUTH_URL: https://authjs.dev/getting-started/deployment#auth_url
    MAIL_HOST: hetzner smtp server
    MAIL_USER: hetzner smtp user
    MAIL_PASS: hetzner smtp password

#### database connection

The database password is implied in the session of the user
running the app, read from $HOME/.pgpass

    PGHOST: localhost
    PGUSER: fp_admin
    PGDATABASE: fp_db_1
    PGOPTIONS: '-c search_path=fp_admin'

#### application settings

    NODE_ENV: production
    BASE_URL: the root URL of the deployed application, for staging that is: https://test.femalepressure.net
