FROM europe-north1-docker.pkg.dev/cgr-nav/pull-through/nav.no/node:24-slim@sha256:d5828aa51cf018f35915c8e0ade7f4dd0f0d2704c03f6a1c251f99e62364b3db

WORKDIR /app
COPY ./src/backend server
COPY ./dist_production build

WORKDIR /app/server

ENV NODE_ENV=production
EXPOSE 3000

CMD ["--import=./build/register.js","--es-module-specifier-resolution=node", "./build/server.js"]