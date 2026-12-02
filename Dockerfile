FROM node:22-alpine AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable

FROM base AS deps

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN DATABASE_URL="postgresql://template:template@localhost:5432/template?schema=public" pnpm prisma:generate
RUN pnpm build

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# One-off migration of checklist photos to Drive: node scripts/migrate-checklist-photos-to-drive.mjs
COPY --from=builder --chown=nextjs:nodejs /app/scripts/migrate-checklist-photos-to-drive.mjs ./scripts/migrate-checklist-photos-to-drive.mjs
COPY --from=builder --chown=nextjs:nodejs /app/lib/photo-drive.ts /app/lib/checklist-equipment.ts /app/lib/checklist.ts ./lib/

# Mount a volume here for report templates (REPORT_DATA_DIR=/data).
RUN mkdir /data && chown nextjs:nodejs /data

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
