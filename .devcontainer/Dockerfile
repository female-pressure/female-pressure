ARG NODE_VERSION=24.14.0

FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /workspace
EXPOSE 3000

FROM base AS dev
RUN apk update && apk add bash postgresql python3 make g++ gzip
USER node
CMD ["bash", "-l"]

FROM base AS production
ENV NODE_ENV=production
RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev
USER node
CMD npm run start
