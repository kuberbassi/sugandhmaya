# Sugandhmaya Storefront

Production storefront for **Sugandhmaya**, a handcrafted Indian incense brand. It combines a React shopping experience with an Express API backed by Supabase Postgres.

## Architecture & Highlights

- **Frontend**: React 19, React Router v7, and Vite with custom design tokens.
- **Backend API**: Express.js API for products, OTP verification, and order processing.
- **Database**: Supabase Postgres with Row-Level Security (RLS) policies.
- **Transact Emails**: Resend API for OTP verification and SendGrid for order receipts.
- **Automated Seeding & Smoke Testing**: Idempotent seeding script (`npm run seed`) and API contract verification (`npm run check:api`).

## Catalog and order lifecycle

The React storefront requests the catalog through the Express API. The API reads Supabase when configured and falls back to the bundled catalog if the catalog request fails. Checkout submits customer details and selected items; the server validates product, variant and quantity against the catalog and calculates prices before writing an order to Supabase. Order persistence requires the configured database; it is not a local failover. Confirmation email is attempted after the order is saved, and an email failure does not undo the saved order.

OTP requests use Resend and an in-memory five-minute code; this storage is process-local and is not a shared, durable session store across serverless instances. Catalog maintenance is performed through the database schema and seeding scripts in this repository. Do not assume an administrative dashboard or payment gateway from the storefront description alone.

## Quick Start

Requirements: Node.js 20+ and npm.

1. **Clone & Install Dependencies**:
   ```powershell
   git clone https://github.com/kuberbassi/sugandhmaya.com.git
   cd sugandhmaya.com
   npm install
   npm install --prefix client
   ```

2. **Configure Environment**:
   Copy `server/.env.example` to `server/.env` and configure your Supabase, Resend, and SendGrid credentials.

3. **Run Development Servers**:
   ```powershell
   npm run dev
   ```
   - Storefront: `http://localhost:5173` (or Vite dev port)
   - Express API: `http://localhost:5000/api`

## Repository Structure

```text
api/                    Vercel serverless entrypoint
client/
  public/media/         Brand, product assets, and videos
  src/components/       Reusable UI components
  src/context/          ShopContext and state store
  src/pages/            Route pages (Home, Shop, Product, Checkout)
docs/                   Database and deployment documentation
scripts/                Catalogue seeding and API verification scripts
server/
  data/                 Canonical product catalog definition
  services/             Database and email integration services
supabase/catalog.sql    Database schema and initial SQL seed
server.js               Express application entrypoint
vercel.json             Vercel deployment configuration
```

## Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Express API (`nodemon`) and Vite frontend (`npm run dev --prefix client`) |
| `npm run seed` | Seeds product catalog and image mappings into Supabase Postgres |
| `npm run check:api` | Runs API contract smoke test |
| `npm run check` | Runs frontend linter and production build |
| `npm start` | Starts Express production server |

## Documentation

- [Database Setup & Schema](docs/DATABASE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## License

GNU Affero General Public License v3.0 only. See [LICENSE.md](LICENSE.md).


Copyright © 2026 Sugandhmaya / indiaonroaming.com. Original project source code is licensed under the [GNU Affero General Public License v3.0 only](LICENSE.md). Third-party components and assets retain their own licenses and notices.
