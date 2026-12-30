FROM node:22-alpine AS base
WORKDIR /app
# Required by the Prisma migration tool
RUN apk add --no-cache openssl

# All dependencies, shared by the development and build stages
FROM base AS deps
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

FROM deps AS source
COPY tsconfig.json tsconfig.build.json eslint.config.js prisma.config.ts vitest.config.ts ./
COPY prisma ./prisma
COPY src ./src
COPY tests ./tests

# Development server with hot reload
FROM source AS dev
EXPOSE 3333
CMD ["sh", "-c", "yarn db:generate && yarn db:deploy && exec yarn dev"]

# Applies pending migrations and exits
FROM source AS migrate
USER node
CMD ["yarn", "db:deploy"]

# Runs the tests against the database in compose.test.yaml
FROM source AS test
RUN yarn db:generate
CMD ["sh", "-c", "yarn db:deploy && yarn test"]

FROM source AS build
RUN yarn build

FROM base AS prod-deps
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production

# Compiled API, running as a non-root user
FROM node:22-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY package.json ./
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3333
CMD ["node", "dist/server.js"]
