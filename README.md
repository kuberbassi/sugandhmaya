# Sugandhmaya

A product and brand showcase built with React, Vite and Express. The collection and cart are available to explore; products are not currently for sale and the API rejects orders and verification requests.

The API reads the public product catalogue from Cloud Firestore and falls back to the bundled catalogue if unavailable. Firestore rules allow public product reads and deny client writes and other collection access. See [database](docs/DATABASE.md) and [deployment](docs/DEPLOYMENT.md) notes.

## Development

Requires Node.js 20+ and npm. Install dependencies with `npm install` and `npm install --prefix client`, then run `npm run dev`. Use `npm run check` for frontend checks and `npm run check:api` for the catalogue and showcase API smoke test.

The historical Supabase schema remains in `supabase/catalog.sql` for reference. It is not used by the running showcase.

## License

AGPL-3.0-only. See [LICENSE.md](LICENSE.md).
