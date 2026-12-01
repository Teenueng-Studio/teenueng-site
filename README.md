# Huuk site

Landing page and docs for Huuk by teenueng, built with Astro + EmDash and deployed on Cloudflare Workers.

## Local development

```bash
bun install
bun dev
```

- Landing: http://localhost:4321/huuk
- Docs: http://localhost:4321/huuk/docs
- Admin: http://localhost:4321/_emdash/admin

The setup wizard applies `seed/seed.json`, which contains the landing pages, docs collection and sample content.

## Pages

| Page | Route |
| --- | --- |
| Landing | `/huuk` |
| Pricing | `/huuk/pricing` |
| Contact | `/huuk/contact` |
| Docs | `/huuk/docs` |
| Docs entry | `/huuk/docs/{slug}` |
| 404 | fallback |

## Deploy

```bash
bun run deploy
```

This runs `astro build` and `wrangler deploy`. The first deploy provisions the D1 database, R2 bucket and KV session namespace named in `wrangler.jsonc`.

Production routes:

- `www.teenueng.com/huuk*` → landing and docs
- `www.teenueng.com/_emdash*` → EmDash admin, API and media

Run the first setup at `https://www.teenueng.com/_emdash/admin` on the production domain, and keep “Include sample content” selected so the seed content is applied.

## Secrets

`EMDASH_ENCRYPTION_KEY` lives in the gitignored `.env` locally. Back it up and set it in production with:

```bash
bunx wrangler secret put EMDASH_ENCRYPTION_KEY
```

## Infrastructure

- Runtime: Cloudflare Workers
- Database: D1
- Media: R2
- Cache/session: Workers KV
- Framework: Astro + `@astrojs/cloudflare`

See [Deploy to Cloudflare](https://docs.emdashcms.com/deployment/cloudflare/) for platform details.
