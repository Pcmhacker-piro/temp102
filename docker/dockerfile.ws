FROM oven/bun:1

WORKDIR /usr/src/app

COPY package.json bun.lock turbo.json ./
COPY packages ./packages
COPY apps/ws ./apps/ws

RUN bun install --frozen-lockfile
RUN cd packages && bun install --frozen-lockfile && bunx prisma generate

EXPOSE 8080

CMD ["bun", "run", "start:ws"]