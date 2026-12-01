# Teenueng site

The Teenueng domain site and Huuk section, built with Astro + the shared Teenueng CMS (EmDash).

## Local development

```bash
bun install
bun dev
```

- Teenueng: http://localhost:4321/
- Huuk: http://localhost:4321/huuk
- Docs: http://localhost:4321/huuk/docs
- Teenueng CMS: http://localhost:4321/_emdash/admin

The setup wizard applies `seed/seed.json`, which contains the landing pages, docs collection and sample content.

## Pages

| Page | Route |
| --- | --- |
| Teenueng home | `/` |
| Pricing | `/huuk/pricing` |
| Contact | `/huuk/contact` |
| Huuk docs | `/huuk/docs` |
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

## GitHub login

GitHub is enabled through `authProviders: [github()]` in `astro.config.mjs`. The admin is branded **Teenueng CMS**.

1. Create a GitHub OAuth App at https://github.com/settings/developers with:
   - Homepage URL: `https://www.teenueng.com/huuk`
   - Authorization callback URL: `https://www.teenueng.com/_emdash/api/auth/oauth/github/callback`
2. Store the credentials as Worker secrets:

```bash
bunx wrangler secret put EMDASH_OAUTH_GITHUB_CLIENT_ID
bunx wrangler secret put EMDASH_OAUTH_GITHUB_CLIENT_SECRET
```

Start GitHub sign-in from `www.teenueng.com`, not `workers.dev`, so the OAuth callback matches the configured host.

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
