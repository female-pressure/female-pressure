ARG NODE_VERSION=24.14.0

FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /workspace
EXPOSE 3000

FROM base AS dev
RUN apk update && apk add bash postgresql python3 make g++ gzip
USER node
CMD ["bash", "-l"]
