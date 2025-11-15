FROM node:24-alpine AS base

WORKDIR /app

FROM base AS deps
RUN apk add --no-cache libc6-compat
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/shared/package.json packages/shared/package.json
COPY packages/database/package.json packages/database/package.json
COPY packages/config/package.json packages/config/package.json
COPY packages/logger/package.json packages/logger/package.json
COPY packages/repositories/package.json packages/repositories/package.json
COPY packages/typescript-config/package.json packages/typescript-config/package.json
RUN npm install -g pnpm@10.22.0
RUN pnpm install --frozen-lockfile

FROM base AS builder
RUN npm install -g pnpm@10.22.0
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY . .
RUN pnpm turbo run build --filter=@performo/web...

FROM base AS runner
ENV NODE_ENV=production
WORKDIR /app

# Install pnpm for running migrations
RUN npm install -g pnpm@10.22.0

# Copy workspace configuration
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=builder /app/pnpm-lock.yaml ./pnpm-lock.yaml

# Copy node_modules
COPY --from=builder /app/node_modules ./node_modules

# Copy database package for migrations
COPY --from=builder /app/packages/database ./packages/database
COPY --from=builder /app/packages/config ./packages/config
COPY --from=builder /app/packages/logger ./packages/logger
COPY --from=builder /app/packages/typescript-config ./packages/typescript-config

# Copy web app
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

# Create startup script that runs migrations then starts the app
RUN echo '#!/bin/sh' > /app/start.sh && \
    echo 'set -e' >> /app/start.sh && \
    echo 'echo "🚀 Starting application..."' >> /app/start.sh && \
    echo 'cd /app' >> /app/start.sh && \
    echo 'pnpm --filter @performo/database db:migrate:run' >> /app/start.sh && \
    echo 'echo "✅ Migrations completed, starting web server..."' >> /app/start.sh && \
    echo 'exec node apps/web/server.js' >> /app/start.sh && \
    chmod +x /app/start.sh

EXPOSE 3000

CMD ["/app/start.sh"]

