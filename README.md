# Sugandhmaya

A static product and brand showcase for an incense collection, built around a calm browsing experience. Explore the collection, view product details, and add items to a local cart. **This is a showcase: products are not currently for sale and orders cannot be placed.**

## What is included

- A responsive React 19 + Vite site deployed via **GitHub Pages** (`sugandhmaya.com`).
- A cart and selection preview stored in browser `localStorage`.
- A static local product catalogue (`client/src/data/catalog.js`) with zero backend, database, or API calls required.

## Run locally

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

## Project structure

```text
client/                    React application, media, and static catalogue
client/src/data/catalog.js Authoritative showcase product catalogue
client/public/CNAME        Custom domain binding for GitHub Pages
.github/workflows/         CI and GitHub Pages deployment workflows
docs/                      Catalogue and deployment notes
server/                    Archived legacy Express API (kept for reference only)
```

See [catalogue notes](docs/DATABASE.md) and [deployment](docs/DEPLOYMENT.md).

## License

The source is licensed under [AGPL-3.0-only](LICENSE.md). Third-party assets retain their own licenses.
