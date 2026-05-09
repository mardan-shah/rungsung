# Rungsang

Rungsang is a Next.js storefront and admin workspace for ready-made and custom clothing. The app now has a stitched-out visual system, protected admin access, editable catalog data, email templates, S3-backed uploads, and storefront pages wired to the same product source of truth.

## Current State

### Implemented

- Public storefront routes for `Home`, `Ready-to-Wear`, `Custom Design`, `Atelier`, `Gallery`, `Custom`, `Shipping & Returns`, `Privacy Policy`, and `Contact Us`.
- Protected admin area under `/admin` with login, signed session cookies, and inactivity expiry.
- Admin sidebar sections for dashboard, orders, inventory, custom designs, emails, and settings.
- Product CRUD for ready-made and custom items, including category, status, pricing, stock notes, sizes, colors, tags, gallery images, and featured flags.
- Hero image uploads and crop/focus controls for storefront settings.
- Image uploads routed through S3 with server-side optimization.
- Email template editing and client email sending through Resend.
- Product cards and detail pages now use the database-backed catalog instead of static seed data.

### In Progress / Next

- End-to-end persistence checks against the real Mongo and S3 setup.
- Final product category workflow refinement, especially how categories and tags are surfaced in storefront filters and admin editing.
- Order management completion, including client info modal handling and order status workflow polish.
- Email sending validation for order-confirmation and client outreach flows.
- Storefront empty-state and collection-filter polish when a category has no published products.
- Security hardening review for admin actions, upload endpoints, and email sending permissions.

## Tech Stack

- Next.js 16
- React
- MongoDB via Mongoose
- S3-compatible storage for images
- Resend for email delivery
- Tailwind CSS
- Lucide icons

## Local Setup

```bash
bun install
bun run dev
```

Open `http://localhost:3000` for the storefront and `http://localhost:3000/admin/login` for the admin area.

## Required Environment

The app expects a `.env.local` file with values for MongoDB, S3, Resend, and admin auth/session settings.

Typical keys include:

- `MONGODB_URI`
- `S3_ENDPOINT`
- `S3_BUCKET_NAME`
- `S3_ACCESS_KEY_ID`
- `S3_SECRET_ACCESS_KEY`
- `NEXT_PUBLIC_S3_URL`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `SESSION_SECRET`

## Notes

- Static catalog fallbacks have been removed. If Mongo is unavailable, product lists will be empty rather than showing seeded data.
- Hero images and product images now support crop/focus values so admin previews match the actual rendered area more closely.
- Uploaded images are optimized before they are stored, which keeps admin uploads and storefront pages faster.

