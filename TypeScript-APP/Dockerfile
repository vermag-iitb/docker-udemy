# Multi stage build

FROM node:24-alpine AS base
WORKDIR /home/app
COPY package*.json ./

# Stage 1: building project
FROM base AS builder
RUN npm ci
COPY tsconfig.json ./
COPY src/ src/

RUN npm run build

# Stage 2: Runner
FROM base AS runner
RUN npm ci --omit=dev
COPY --from=builder /home/app/dist ./dist

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system -uid 1001 nodejs

USER nodejs
EXPOSE 8000
ENV PORT=8000
# bcz script has PORT defined, so that user can override it

CMD ["npm", "start"]