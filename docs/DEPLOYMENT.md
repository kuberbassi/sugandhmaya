# Deployment

Sugandhmaya deploys automatically to **GitHub Pages** via [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) on every push to `main`.

## Setup

1. In GitHub repo settings → **Pages**, set **Source** to **GitHub Actions**.
2. Point DNS for `sugandhmaya.com` (and `www` CNAME) to GitHub Pages:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www`: `kuberbassi.github.io`
3. Enable **Enforce HTTPS** once DNS propagates.

The workflow copies `client/dist/index.html` to `client/dist/404.html` so direct refreshes on routes like `/shop` or `/product/rose` resolve properly.

Vercel (`vercel.json`) and Cloud Firestore (`sugandhmaya-kuber`) are no longer used. Run `npm run check` before pushing.
