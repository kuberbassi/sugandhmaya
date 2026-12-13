# Sugandhmaya

A product and brand showcase for an incense collection, built around a calm browsing experience. Explore the collection, view product details, and add items to a local cart. **This is a showcase: products are not currently for sale and orders cannot be placed.**

## What is included

- A responsive React website with collection and product pages.
- A cart and selection preview stored in the browser.
- A Cloud Firestore product catalogue, served through an Express API. If Firestore is unavailable, the API serves the bundled catalogue instead.
- Firestore rules that allow public product reads while denying client writes and access to other collections.

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npm install --prefix client
npm run dev
```

Open `http://127.0.0.1:5176`. The development server proxies `/api` requests to Express on port 5000. The catalogue uses the showcase Firebase project by default; `FIREBASE_PROJECT_ID` can optionally select another project with the same catalogue structure and rules. No Firebase service-account key is needed for public catalogue reads.

## Checks

```bash
npm run check       # frontend lint and production build
npm run check:api   # live Firestore catalogue and blocked-order smoke test
```

The API smoke test requires an internet connection to Firestore.

## Project structure

```text
client/                 React application and media
server/data/catalog.js  Local catalogue fallback
server/services/        Firestore catalogue integration
server.js               Express API and static serving
api/index.js            Vercel serverless entry point
firestore.rules         Catalogue access rules
docs/                   Database and deployment notes
```

See [database setup](docs/DATABASE.md) and [deployment](docs/DEPLOYMENT.md). The current Express API requires a server-capable host; GitHub Pages cannot run it by itself.

## License

The source is licensed under [AGPL-3.0-only](LICENSE.md). Third-party assets retain their own licenses.
