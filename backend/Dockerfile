# syntax=docker/dockerfile:1

FROM node:25-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY backend/package.json backend/package.json
RUN npm ci --workspace backend --include-workspace-root

FROM deps AS build
COPY backend/tsconfig.json backend/tsconfig.json
COPY backend/src backend/src
RUN npm run backend:build

FROM node:25-alpine AS production
ENV NODE_ENV=production
WORKDIR /app

COPY package.json package-lock.json ./
COPY backend/package.json backend/package.json
RUN npm ci --omit=dev --workspace backend --include-workspace-root && npm cache clean --force

COPY --from=build /app/backend/dist backend/dist

USER node
EXPOSE 3000
CMD ["node", "backend/dist/server.js"]
