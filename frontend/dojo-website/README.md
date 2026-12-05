# dojo-website (Angular 18 frontend)

See the [repository README](../../README.md) for architecture, quickstart and WordPress configuration.

| Command | What it does |
| --- | --- |
| `npm start` | Dev server on http://localhost:4200 |
| `npm run build` | Production browser + SSR bundles, prerenders all pages to `dist/dojo-website` |
| `npm run test:ci` | Karma/Jasmine unit tests in ChromeHeadless |
| `npm run smoke:ssr` | Boots the built SSR server and checks every route renders |
| `npm run serve:ssr:dojo-website` | Runs the built SSR server (`PORT`, `PUBLIC_ORIGIN` env vars) |
| `WP_API_BASE_URL=... npm run config:wp` | Writes the WordPress API URL into `src/environments/environment.ts` |
