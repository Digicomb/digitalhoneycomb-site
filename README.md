# digitalhoneycomb.com

Astro site for Digital Honeycomb, built on the same structure as missional.io.

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `localhost:4321`          |
| `npm run build`   | Build to `./dist/`                      |
| `npm run preview` | Preview the production build locally    |

- Content: `src/pages/index.astro` (services and steps are arrays at the top).
- Contact address: `src/config.ts`.
- Icons: edit `public/favicon.svg`, then run `node scripts/make-icons.cjs`.
- Deploy: `.github/workflows/deploy.yml` publishes to GitHub Pages on push to `main`.

## Contact form

The "Start a conversation" form inserts into `digicomb_contact_requests` in the shared Digicomb Supabase project (also used by missional.io). The public key can insert but not read. A database trigger emails each request through Resend, with the visitor as reply-to.

Setup: run `supabase/migrations/001_digicomb_contact_requests.sql` in the Supabase SQL Editor, then create the two Vault secrets listed in it.

## Supabase keep-alive

`.github/workflows/supabase-keepalive.yml` writes a heartbeat to the shared Digicomb project every 6 hours (03:43, 09:43, 15:43, 21:43 UTC), so the free-tier project never pauses. Digicomb/missional-site runs the same job 3 hours offset as a backup. The `keep_alive()` function and `keep_alive_heartbeat` table are defined in missional-site's `supabase/migrations/003_keepalive_heartbeat.sql` and `004_fix_keepalive_ambiguous_source.sql`.
