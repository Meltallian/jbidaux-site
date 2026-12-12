# jbidaux.ch

Zero-dependency static personal portfolio for **Jérémie Bidaux** (`https://jbidaux.ch`), modeled after Swiss Federal Railways (SBB/CFF) departure boards and Josef Müller-Brockmann's International Typographic Style.

## Architecture

- **100% static, zero build step:** plain `index.html`, `styles.css`, and `app.js` with no external runtime dependencies or font CDNs.
- **Bilingual (FR / EN):** respects `?lang=fr|en`, persists preference in `localStorage`, and falls back to browser locale.
- **Strict security posture (`_headers`):** strict CSP (`default-src 'none'`, `'self'` only for scripts/styles/assets, zero inline scripts/styles), `X-Frame-Options: DENY`, `nosniff`, and immutable asset caching.
- **Progressive enhancement & print support:** pre-rendered HTML snapshot for crawlers and clean print layout (`@media print`).

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment (Cloudflare Pages + Infomaniak DNS)

1. In Cloudflare Pages, connect the `Meltallian/jbidaux-site` repository (production branch `main`, build command empty, build output directory `/`).
2. Add custom domain `jbidaux.ch` (and `www.jbidaux.ch` redirecting to apex if desired).
3. In Infomaniak DNS Manager for `jbidaux.ch`, configure the `CNAME` / DNS target provided by Cloudflare Pages.
4. Confirm HTTPS / `_headers` rules are active on `https://jbidaux.ch`.
