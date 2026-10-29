ARG NODE_VERSION=24.14.0

FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /workspace
EXPOSE 3000

FROM base AS dev
# postgres client pinned: alpine has no 15 to match the db, and 18's pg_dump writes a preamble 15 rejects
RUN apk update && apk add bash postgresql16-client python3 make g++ gzip
USER node
CMD ["bash", "-l"]
