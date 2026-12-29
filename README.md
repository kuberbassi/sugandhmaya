<div align="center">
  <h1>Sugandhmaya</h1>
  <p><strong>The Art of Modern Ritual</strong></p>
  <p>A static brand and product showcase for handcrafted Indian incense, built with React 19 and Vite and deployed via GitHub Pages.</p>
  <p>
    <a href="https://kuberbassi.github.io/sugandhmaya/">Live Showcase</a> ·
    <a href="LICENSE.md">AGPL-3.0-only</a> ·
    <a href="docs/DEPLOYMENT.md">Deployment</a>
  </p>
</div>

> **Showcase notice:** Products are not currently for sale. Checkout, mailing, and database services are closed; the cart runs locally in browser `localStorage`.

## Highlights

- **Calm editorial storefront** — curated home showcase, full shop browsing, detailed product pages, and responsive layouts.
- **Zero-backend architecture** — powered by a static local catalogue (`client/src/data/catalog.js`) with no runtime API, database, or email calls.
- **Local cart preview** — add/update/remove items using browser `localStorage`.
- **Automated deployment** — CI lint/build checks and automatic deployment to GitHub Pages via `.github/workflows/`.

## Architecture

```mermaid
flowchart LR
  SRC["Static Product Catalogue\n(client/src/data/catalog.js)"] --> APP["React 19 + Vite SPA\n(client/src/)"]
  APP <--> LS[("Browser localStorage\n(Local Cart Preview)")]
  MEDIA["Static Brand & Product Media\n(client/public/media/)"] --> APP
  CI["GitHub Actions\n(ci.yml + pages.yml)"] --> GH["GitHub Pages\n(kuberbassi.github.io/sugandhmaya/)"]
  APP --> CI
```

## Project Structure

```text
client/                    React 19 + Vite showcase app
client/src/data/catalog.js Authoritative static product catalogue
client/public/media/       Optimized WebP brand and product imagery
client/public/             robots.txt, sitemap.xml, llms.txt, llms-full.txt
.github/workflows/         CI (ci.yml) and GitHub Pages deploy (pages.yml)
docs/                      Catalogue (DATABASE.md) and deployment (DEPLOYMENT.md) notes
server/                    Archived legacy Express API (inactive, reference only)
```

## Run Locally

Requires Node.js 22+ and npm.

```bash
npm install --prefix client
npm run dev:client
```

Open `http://127.0.0.1:5176`.

## Checks

```bash
npm run check       # frontend lint and production build
```

## License

Licensed under **[AGPL-3.0-only](LICENSE.md)**. Third-party brand and media assets retain their own rights.

## Author

Built by **Kuber Bassi** · [kuberbassi.com](https://kuberbassi.com) · [me@kuberbassi.com](mailto:me@kuberbassi.com)
