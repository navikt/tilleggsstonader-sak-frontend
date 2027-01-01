FROM europe-north1-docker.pkg.dev/cgr-nav/pull-through/nav.no/node:24-slim@sha256:c58ea3e3ed2aabfe44452c23e05809d37d3ed27d70b964fe2c3546f0767bf4a5

WORKDIR /app
COPY ./src/backend server
COPY ./dist_production build

WORKDIR /app/server

ENV NODE_ENV=production
EXPOSE 3000

CMD ["--import=./build/register.js","--es-module-specifier-resolution=node", "./build/server.js"]