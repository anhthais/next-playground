# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable && corepack prepare pnpm@12.3.4 --activate
WORKDIR /app

FROM base AS dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

FROM dependencies AS builder
COPY . .
ARG APP_VERSION=development
ARG BUILD_DATABASE_URL=postgresql://northstar:northstar@host.docker.internal:5432/northstar
ENV APP_VERSION=$APP_VERSION
ENV APP_URL=http://localhost:3000
ENV DATABASE_URL=$BUILD_DATABASE_URL
ENV SESSION_SECRET=build-only-session-secret-at-least-32-characters
ENV DRAFT_MODE_SECRET=build-only-draft-secret-at-least-32-characters
ENV CATALOG_WEBHOOK_SECRET=build-only-webhook-secret-at-least-32-characters
RUN pnpm build

FROM dependencies AS migrator
COPY . .
CMD ["pnpm", "release:migrate"]

FROM node:22-alpine AS runner
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
