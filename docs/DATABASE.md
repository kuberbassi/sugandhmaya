# Catalogue Data

Sugandhmaya is a pure static showcase with **no active database or Firebase project**.

- The live frontend reads directly from [`client/src/data/catalog.js`](../client/src/data/catalog.js) (instant load, zero network requests).
- The archived backend fallback copy lives at [`server/data/catalog.js`](../server/data/catalog.js) for reference.
- The legacy Cloud Firestore project (`sugandhmaya-kuber`) has been retired and shut down.
- Orders and email verification remain disabled on the showcase.

To add, edit, or reorder products, update `client/src/data/catalog.js` and push to `main` — GitHub Pages rebuilds and deploys automatically.
