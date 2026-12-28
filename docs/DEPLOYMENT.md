# Deployment

Sugandhmaya deploys automatically to the default **GitHub Pages** URL (`https://kuberbassi.github.io/sugandhmaya/`) via [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) on every push to `main`.

## Setup

1. In GitHub repo settings → **Pages**, set **Source** to **GitHub Actions**.
2. Push to `main` — no custom domain or DNS setup required.

Vite builds with `base: '/sugandhmaya/'`, React Router uses `basename={import.meta.env.BASE_URL}`, and the workflow copies `client/dist/index.html` to `client/dist/404.html` so direct refreshes on routes like `/sugandhmaya/shop` or `/sugandhmaya/product/rose` resolve properly.

Vercel (`vercel.json`) and Cloud Firestore (`sugandhmaya-kuber`) are no longer used. Run `npm run check` before pushing.
