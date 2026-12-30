# Teenueng site

Public Teenueng site, product pages, documentation and the shared Teenueng CMS. Part of [Teenueng Studio](https://github.com/Teenueng-Studio).

## Stack

- Astro 7 on Cloudflare Workers
- shadcn/ui + Tailwind CSS
- EmDash CMS (`/_emdash/admin`)
- Cloudflare D1 (content), R2 (media) and KV (sessions)
- Bun

## Routes

| Route | Page |
| --- | --- |
| `/` | Teenueng home |
| `/huuk` | Huuk product page |
| `/pugu` | Pugu product page |
| `https://ruum.teenueng.com` | RUUM workshop booking |
| `/docs` | Documentation hub |
| `/docs/{slug}` | Documentation article |
| `/blog` | Blog |
| `/announcements` | Version announcements |
| `/huuk/pricing`, `/huuk/contact` | Huuk commercial pages |
| `/privacy`, `/terms`, `/security` | Legal and security pages |
| `/huuk/docs` | Legacy Huuk documentation |
| `/_emdash/admin` | Teenueng CMS |

## Local development

```bash
bun install
bun dev
```

Open <http://localhost:4321>. The CMS is at <http://localhost:4321/_emdash/admin>.

RUUM workshop booking runs on the RUUM host locally:

```bash
cp .dev.vars.example .dev.vars
bun run db:local
bun run dev:ruum
```

Then open <http://127.0.0.1:4321>. See [`docs/ruum-launch-runbook.md`](docs/ruum-launch-runbook.md).

The seed file is [`seed/seed.json`](seed/seed.json). It contains the site settings, menus, products, pages, docs, blog posts and announcements.

## Environment

| Variable | Purpose |
| --- | --- |
| `EMDASH_ENCRYPTION_KEY` | CMS encryption key; set as a Worker secret in production |
| `EMDASH_OAUTH_GITHUB_CLIENT_ID` | GitHub OAuth app client ID |
| `EMDASH_OAUTH_GITHUB_CLIENT_SECRET` | GitHub OAuth app client secret |

Never commit `.env` files or production secrets.

## Deploy

```bash
bun run build
bun run deploy
```

Production deploys can also run from GitHub Actions: **Actions → Deploy → Run workflow**. The job uses the protected `production` environment, runs typecheck and build before `wrangler deploy`, and records the Worker version in the run summary. It needs a repository or `production` environment `CLOUDFLARE_API_TOKEN` secret (Workers Scripts, KV Storage, R2 Storage, D1 and Workers Routes edit) and a `CLOUDFLARE_ACCOUNT_ID` variable or secret. Pull requests only run CI; the Deploy workflow is manual and does not trigger on push or preview branches.

Production routes:

- `www.teenueng.com/*` → Teenueng site and CMS
- `teenueng.com/*` → 301 redirect to `www.teenueng.com`
- `/_emdash/*` → CMS admin, API and media
- `ruum.teenueng.com/*` → RUUM Worker, deployed from [`Teenueng-Studio/ruum`](https://github.com/Teenueng-Studio/ruum); this repository must not claim that route

The Worker configuration is in [`wrangler.jsonc`](wrangler.jsonc); bindings are D1 `DB`, R2 `MEDIA` and KV `SESSION`.

## Automatic announcements

Every push to `main` publishes the pushed commits to `/announcements` through the EmDash content API. One entry is created per day (Asia/Bangkok); later pushes on the same day append to that entry. Commit prefixes map to change types: `feat` → feature, `fix` → fix, everything else → improvement. Add `[skip announcement]` to a commit subject to leave it out. The workflow lives in [`.github/workflows/announce.yml`](.github/workflows/announce.yml) and the script in [`scripts/announce-from-push.mjs`](scripts/announce-from-push.mjs).

One-time setup:

1. Open `https://www.teenueng.com/_emdash/admin` → Settings → API Tokens and create a token with the `content:read` and `content:write` scopes.
2. Store the token as a repository secret:

```bash
gh secret set EMDASH_API_TOKEN --repo Teenueng-Studio/teenueng-site
```

`SITE_URL` defaults to `https://www.teenueng.com`. Override it with a repository variable (`gh variable set SITE_URL`) if the site moves. Run the workflow manually with **Run workflow → dry_run** to preview the payload without publishing.

## Security

Report vulnerabilities privately via GitHub Security Advisories or `info@teenueng.com`. Do not open a public issue for a vulnerability.

## License

MIT. See [`LICENSE`](LICENSE).
