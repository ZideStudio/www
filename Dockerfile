# Build
FROM node:22-alpine3.21 AS builder

WORKDIR /app

COPY package*.json ./
ENV npm_config_fetch_retries=5
# Second attempt: npm does not retry a download cut mid-transfer
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts || npm ci --ignore-scripts

COPY . .
RUN npm run build

# Production
FROM node:22-alpine3.21 AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

CMD ["node", "server.js"]
