# Wanai PWA — Phase 1 (free)

Built Dec 14, 2026 from Wan v619. Updated Dec 15, 2026 to Wan Live v14 (view-only public build; live buttons + Ves chat stay in Allan's private Wan Live). Dry-run/paper only — no live orders, no paid services.

## What's inside
- `index.html` — Wan Live v14 terminal (Stochastic RSI + divergence, purple/gold top+bottom chevrons), view-only: PWA head tags, service-worker registration, dismissible install banner, and a guard so BUY/SELL/SL&TP/Reverse taps submit nothing here. Ves link button only on Allan's device via ?ves=1 flag (?ves=0 clears); shared links never show it.
- `manifest.webmanifest` — Wanai, standalone, black theme, 192/512 + maskable icons.
- `icons/` — app icons (120–512) and iPhone splash screens, from the Wan logo.
- `sw.js` — offline app shell (cache-first), live market/feed data network-only (never fakes stale prices as live), push handler stub (no push service wired yet).
- `offline.html` — honest offline screen.

## Install on iPhone (once hosted over HTTPS)
1. Open the Wanai link in **Safari** (not the Muse app, not Chrome).
2. Tap **Share** (square with arrow).
3. Tap **Add to Home Screen**, then **Add**.
4. Open **Wanai** from the home screen — full-screen, own icon, splash screen.

Android Chrome: open link, tap **Install** on the banner (or menu → Install app).

## Hosting (free)
A PWA must be served over HTTPS from one origin so the service worker and manifest work.
Free options: GitHub Pages, Cloudflare Pages, Netlify — upload this whole folder, no build step.
Current GitHub token is Gist-only, so GitHub Pages needs a repo-scoped token entered via the secure entry page (Safari, muse.ai signed in) — or Allan drags this folder into Netlify/Cloudflare Pages free tier.

## Notes
- Live Wan page (slug `wan`) is untouched; this is a separate package.
- Push notifications: handler stub only. iOS push needs home-screen install (16.4+) plus a Web Push sender — Phase 2, still free-tier possible.
- Updates: replace `index.html` with the next Wan version + bump the cache name in `sw.js`.
