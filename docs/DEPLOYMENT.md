# Deployment

The React showcase and Express catalogue API run on Vercel using `vercel.json`. GitHub Pages alone does not run the Express API. `FIREBASE_PROJECT_ID` is optional and defaults to `sugandhmaya-kuber`; it is not a secret. Catalogue reads do not need server credentials.

Orders and verification emails are disabled. Do not expose service-account credentials in frontend code. See [database documentation](DATABASE.md) for rules and migration details.

Run `npm run check` and `npm run check:api` before deployment.
