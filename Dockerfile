FROM europe-north1-docker.pkg.dev/cgr-nav/pull-through/nav.no/node:24-slim@sha256:dab61f87470bfd2b01e3abcab8a09bf21a82975f82e2450b996bdc017bc66709

WORKDIR /app
COPY ./src/backend server
COPY ./dist_production build

WORKDIR /app/server

ENV NODE_ENV=production
EXPOSE 3000

CMD ["--import=./build/register.js","--es-module-specifier-resolution=node", "./build/server.js"]