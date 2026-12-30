FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile \
  && yarn playwright install --with-deps --only-shell chromium
COPY playwright.config.ts ./
COPY tests ./tests
CMD ["yarn", "test"]
