# Dependencies shared by the development and build stages
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Project files needed to run and build the application
FROM deps AS source
COPY index.html vite.config.ts tsconfig.json eslint.config.js ./
COPY public ./public
COPY src ./src

# Development server with hot reload
FROM source AS dev
EXPOSE 3000
CMD ["yarn", "dev", "--host", "0.0.0.0"]

# Production build. The Google Maps key is embedded in the public bundle,
# so it must be restricted by domain in the Google Cloud console.
FROM source AS build
ARG VITE_GOOGLE_MAPS_API_KEY=""
ENV VITE_GOOGLE_MAPS_API_KEY=$VITE_GOOGLE_MAPS_API_KEY
RUN yarn build

# Static files served by Nginx as a non-root user
FROM nginxinc/nginx-unprivileged:stable-alpine AS prod
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
