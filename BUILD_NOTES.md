# pcb build notes (2026-12-05)
Upstream: brightmann/pcb = fork of pycoder2000/blog "Mere Musings" (Next 12.1.4, MDX).
Changes vs upstream HEAD fdbbc85: blog-only. Removed non-blog pages, /api, Prisma, Spotify/Lyket/giscus/GA/Google Fonts/jsdelivr, share buttons, view counters.
Home `/` = post list (newest first, 5/page), `/page/N`, Previous/Next, search kept. Posts at /blog/<slug>. public/_redirects maps /blog -> /.
Build: NODE_OPTIONS=--openssl-legacy-provider npm ci --legacy-peer-deps --ignore-scripts && npm run build  (next build && next export -> out/)
Deploy: wrangler pages deploy out --project-name pcb (Cloudflare Pages project pcb, https://pcb-8k3.pages.dev/), account token from vault item "Cloudflare API token pb-deploy".
Not pushed to GitHub yet (needs sudo email code).
