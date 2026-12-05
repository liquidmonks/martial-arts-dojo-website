# Martial Arts Dojo Website

[![CI](https://github.com/liquidmonks/martial-arts-dojo-website/actions/workflows/ci.yml/badge.svg)](https://github.com/liquidmonks/martial-arts-dojo-website/actions/workflows/ci.yml)
![Angular 18](https://img.shields.io/badge/Angular-18-dd0031?logo=angular)
![Headless WordPress](https://img.shields.io/badge/Headless-WordPress-21759b?logo=wordpress)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A headless WordPress + Angular 18 SSR starter for martial arts dojos: class schedules, instructor bios, seminars, news and a gear storefront. It runs out of the box on built-in sample content (a fictional "Northside Budokan" aikido studio), and switches to live WordPress content when you point it at a backend.

## Architecture

```
Headless WordPress REST API  ->  WordPressContentService  ->  Angular 18 SSR (prerendered)
   /wp-json/wp/v2/...             typed models + mapping        9 pages, Tailwind CSS
                                        |
                                        +-- no URL configured, request fails, or empty
                                            response  ->  typed sample dojo content
```

`frontend/dojo-website/src/app/services/wordpress-content.service.ts` fetches `posts`, `classes`, `instructors`, `seminars` and `products` from `<WP_API_BASE_URL>/wp/v2/<resource>`. Custom fields are read from the `acf` object (Advanced Custom Fields with "Show in REST API" enabled). Every method falls back to sample data, so a missing or broken backend never produces an empty site.

## Quickstart

```bash
cd frontend/dojo-website
npm install
npm start          # http://localhost:4200
```

Requires Node 18.19+ (Node 20 LTS recommended). No WordPress needed.

## Connecting a live WordPress instance

1. In WordPress, register REST-enabled custom post types `classes`, `instructors`, `seminars` and `products` (`show_in_rest: true`). Regular `posts` are used for news.
2. Expose these fields via ACF or `register_rest_field`:

   | Type | Fields |
   | --- | --- |
   | classes | `day`, `start_time`, `end_time`, `level`, `instructor` |
   | instructors | `rank` (bio is the post content) |
   | seminars | `date`, `location`, `guest_instructor`, `fee` |
   | products | `price`, `category` |

3. Set the API root and rebuild:

   ```bash
   WP_API_BASE_URL=https://cms.example.com/wp-json npm run config:wp
   npm run build
   ```

   (or edit `wpApiBaseUrl` in `src/environments/environment.ts`). Make sure the WordPress site allows CORS from your frontend origin.

## Pages

| Route | Content |
| --- | --- |
| `/about` | Welcome and dojo values |
| `/classes` | Weekly class schedule |
| `/instructors` | Instructor bios and ranks |
| `/seminars` | Upcoming seminars |
| `/news-events` | News feed |
| `/resources` | Etiquette and glossary |
| `/storefront` | Gear and uniforms |
| `/donate` | Donation tiers (bring your own payment link) |
| `/visit` | Address, hours and first-visit FAQ |

## Scripts (in `frontend/dojo-website`)

| Command | Purpose |
| --- | --- |
| `npm run build` | Browser + SSR bundles, prerenders every page |
| `npm run test:ci` | Unit tests in ChromeHeadless |
| `npm run smoke:ssr` | Starts the built SSR server and checks all routes |
| `npm run serve:ssr:dojo-website` | Runs the SSR server (`PORT`, `PUBLIC_ORIGIN`) |

CI (`.github/workflows/ci.yml`) runs install, build, unit tests and the SSR smoke test on Ubuntu.

## Security notes

- The SSR server renders against `PUBLIC_ORIGIN` (default `http://localhost:$PORT`) rather than the request's `Host` header. Set `PUBLIC_ORIGIN` to your public URL in production.
- Angular 18 is out of security support, and `npm audit` reports advisories in `@angular/*` 18 and its build tooling that are only fixed in newer majors. If you deploy this beyond a demo, plan an upgrade to a supported Angular release.
- No payments, secrets or credentials are included; the donate and storefront pages are display-only.

## License

MIT, see [LICENSE](LICENSE).
