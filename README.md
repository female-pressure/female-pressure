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

next, direnv should ask you to allow the configuration. if that does not happen,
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

### Runing the development server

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
