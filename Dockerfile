FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --allow-build @parcel/watcher --allow-build lmdb --allow-build msgpackr-extract
COPY . .
RUN pnpm build

FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/dist/hsm-website ./dist/hsm-website
USER node
EXPOSE 4000
CMD ["node", "dist/hsm-website/server/server.mjs"]
