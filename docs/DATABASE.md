# Catalogue database

The showcase reads the `products` collection in Cloud Firestore project `sugandhmaya-kuber` (Mumbai, `asia-south1`). The server uses public REST reads. Security rules in `firestore.rules` allow public reads of products and deny client writes and all other access. No service account key is needed to serve the catalogue.

Products were copied from Supabase with the original IDs and fields and verified against the source. Supabase was not deleted. Orders are disabled; the source contained no order records at migration. Keep historical Supabase assets for reference until independently reviewed.

The server falls back to the bundled catalogue if Firestore is unavailable. Manage catalogue updates through authenticated Firebase tooling, and deploy rule changes using `firebase deploy --only firestore:rules --project sugandhmaya-kuber`.
