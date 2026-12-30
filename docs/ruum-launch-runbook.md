# RUUM launch runbook

This runbook is for local verification and for the owner steps that need production access. Do not apply these production commands from an unattended agent.

## Local

```fish
bun install
cp .dev.vars.example .dev.vars
bun run db:local
bun run dev:ruum
```

In another shell:

```fish
bun run test
bun run smoke:ruum
```

Open `http://127.0.0.1:4321`. Local admin sign-in uses `RUUM_LOCAL_ADMIN_PASSWORD` from `.dev.vars` and works only in development on localhost.

Sample sessions are labelled **Sample**. They are not a confirmed programme.

## Production owner steps

1. Take a D1 backup of `huuk-site-db`.
2. Apply migrations in order, including `0006_ruum_workshops.sql` and `0007_ruum_sessions.sql`, on the Worker that serves `ruum.teenueng.com` (`Teenueng-Studio/ruum`).
3. Replace sample sessions with the real programme: workshop, date, start/end ICT, capacity, and whether booking is open.
4. Set Worker secrets: `RESEND_API_KEY`, `RUUM_ADMIN_SESSION_SECRET`, `RUUM_OIDC_CLIENT_SECRET`.
5. Confirm `RUUM_BOOKINGS_FROM` is a verified teenueng.com sender. A missing value must fail; do not use `onboarding@resend.dev`.
6. Set `RUUM_BOOKINGS_REPLY_TO` to the owner-chosen reply address. This repository does not invent one.
7. Confirm SPF, DKIM and DMARC, then send a real receipt to a mailbox the owner controls and check spam placement.
8. Add `CLOUDFLARE_API_TOKEN` before using the teenueng-site Deploy workflow.
9. Deploy the RUUM Worker that owns `ruum.teenueng.com`. This marketing site must not claim that route.
10. On the live host: browse a workshop, book, receive the email, open My bookings, cancel, and check admin attendees plus CSV.

## What this repository cannot finish alone

- Real workshop dates, prices if they differ from the current CMS copy, venues, and legal review.
- Production migration, backup, deploy, and a live receipt email.
- Porting or deploying this booking code onto the standalone `ruum` Worker that currently serves the exhibition site.
