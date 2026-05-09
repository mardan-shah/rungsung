# Rungsang Implementation Plan

## 1. Objective

Build the Stitch design set as a production-grade Next.js 16 storefront with:

- Cloudflare R2 for image storage
- Resend for transactional email
- MongoDB for application data
- `shadcn/ui` primitives used wherever they fit naturally
- route-first organization in `app/`
- page-local `components/` folders for non-shared UI
- only globally shared UI in `/components`
- shared formatting/conversion helpers in `lib/common.ts`

The visual target is not a generic storefront. It should preserve the editorial luxury direction visible in Stitch: asymmetric composition, premium spacing, serif-led hierarchy, restrained motion, and strong image-led storytelling.

## 2. Inputs Used

### Stitch screens

Public/storefront:

- `Home Page - The Atelier Experience`
- `Home Page (Mobile)`
- `The Atelier Story`
- `The Atelier Story (Mobile)`
- `The Gallery`
- `Ready-to-Wear Collection`
- `Ready-to-Wear (Mobile)`
- `Ready-to-Wear Product Detail`
- `RTW Product Detail (Mobile)`
- `Custom Design Gallery (Desktop)`
- `Custom Gallery (Mobile)`
- `Custom Product Detail`
- `Custom Product Detail (Mobile)`
- `Detailed Cart & Checkout`
- `Checkout (Mobile)`
- `Thank You`
- `Thank You (Mobile)`

Internal:

- `Admin Dashboard (Desktop)`
- `Admin Dashboard (Mobile)`

Asset:

- `rungsang.svg`

### Stitch design system signals

- Warm cream-based surfaces, no harsh pure white
- Deep charcoal text instead of pure black
- Pink accent used sparingly
- serif headlines, expressive display accent, clean sans for utility text
- no heavy border grid
- section separation via tonal shifts and spacing
- editorial asymmetry over boxed ecommerce templates

### Existing config patterns reused from your other projects

MongoDB:

- Reuse the `field` singleton Mongoose pattern
- Env: `MONGODB_URI`
- Connection options worth copying:
  - cached connection on `global`
  - `bufferCommands: false`
  - `serverSelectionTimeoutMS: 5000`

Cloudflare R2:

- Reuse the S3-compatible client approach from `field` / `haizra`
- Recommended env contract for this project:
  - `S3_ENDPOINT`
  - `S3_BUCKET_NAME`
  - `S3_ACCESS_KEY_ID`
  - `S3_SECRET_ACCESS_KEY`
  - `NEXT_PUBLIC_S3_URL`
- Important implementation detail:
  - sanitize the endpoint so it does not end with `/`
  - strip an accidentally appended bucket name
  - use `region: "auto"` and `forcePathStyle: true`

Resend:

- Reuse the official `resend` SDK pattern from `field`
- Base env:
  - `RESEND_API_KEY`
- Add project-specific envs:
  - `RESEND_FROM_EMAIL`
  - `RESEND_ADMIN_EMAIL`

## 3. Next.js Conventions To Follow

Based on Next.js 16 docs:

- use route groups to split storefront and admin concerns
- keep one root layout unless we explicitly want full page reloads between app sections
- layouts cache across navigations, so anything that depends on live pathname/search params belongs in client children, not in the layout itself
- dynamic route `params` are promise-based
- `route.ts` cannot live at the same segment level as `page.tsx`
- colocated route files are safe inside `app/`, so page-local `components/` folders are acceptable

## 3.1 Type Conventions

Type discipline should be strict from day one. This project should not accumulate ad hoc anonymous object types across pages.

### Core rules

- prefer `type` for composed UI/data shapes and unions
- prefer `interface` only when declaration merging or class-style extension is actually useful
- export named types for all cross-file contracts
- avoid `any`
- avoid broad `unknown` unless it is narrowed immediately
- keep database document types separate from UI/view-model types
- keep form input types separate from persisted data types

### File placement

- `types/`
  - cross-domain public types
  - route payloads
  - shared commerce/admin/content contracts
- `lib/models/`
  - mongoose schema types and model-adjacent inferred types
- route-local `types.ts`
  - only for page-specific view-models that are not reused elsewhere

### Naming conventions

- database record types:
  - `ProductDocument`
  - `OrderDocument`
  - `GalleryEntryDocument`
- domain entities:
  - `Product`
  - `Order`
  - `GalleryEntry`
- UI projection types:
  - `ProductCardItem`
  - `ProductDetailView`
  - `CheckoutSummaryView`
- action result types:
  - `SubmitInquiryResult`
  - `CreateOrderResult`
- props:
  - `ProductCardProps`
  - `CheckoutFormProps`
- store types:
  - `CartState`
  - `CartActions`
  - `CatalogFeedState`

### Derivation strategy

- derive form types from Zod schemas where possible
- infer route param types from Next helpers where practical
- map database types into UI-specific types through explicit transformers

### Common anti-patterns to avoid

- passing raw mongoose documents into components
- reusing admin DTOs directly in storefront components
- mixing nullable backend fields into display components without normalization
- defining props inline in component signatures once the type is reused

## 4. Route Map

### Storefront routes

- `/`
  - editorial homepage
  - featured ready-to-wear, custom entry, gallery teaser, story teaser
- `/atelier-story`
  - brand and craft narrative
- `/gallery`
  - visual editorial gallery / campaign grid
- `/ready-to-wear`
  - collection listing and merchandising
- `/ready-to-wear/[slug]`
  - transactional product detail
- `/custom`
  - landing page for bespoke flow
  - should bridge to inquiry-first behavior
- `/custom/gallery`
  - bespoke showcase / inspiration library
- `/custom/[slug]`
  - custom design detail page
  - inquiry CTA first, optional cart/deposit only if business confirms it
- `/checkout`
  - cart + shipping + order summary
- `/thank-you`
  - order confirmation

### Admin routes

- `/admin`
  - dashboard shell
- future expansion:
  - `/admin/products`
  - `/admin/products/[id]`
  - `/admin/custom`
  - `/admin/orders`
  - `/admin/content`
  - `/admin/media`

## 5. Recommended App Structure

```text
app/
  layout.tsx
  globals.css

  (storefront)/
    layout.tsx
    page.tsx
    components/

    atelier-story/
      page.tsx
      components/

    gallery/
      page.tsx
      components/

    ready-to-wear/
      page.tsx
      loading.tsx
      components/
      [slug]/
        page.tsx
        loading.tsx
        components/

    custom/
      page.tsx
      components/
      gallery/
        page.tsx
        components/
      [slug]/
        page.tsx
        components/

    checkout/
      page.tsx
      components/

    thank-you/
      page.tsx
      components/

  (admin)/
    admin/
      layout.tsx
      page.tsx
      components/

components/
  ui/
  shared/
  commerce/
  forms/
  motion/

lib/
  common.ts
  db.ts
  env.ts
  mongoose/
  r2.ts
  resend.ts
  auth.ts
  seo.ts
  constants.ts
  validators.ts
  queries/
  actions/
  models/

types/
  commerce.ts
  content.ts
  admin.ts
  api.ts
```

## 6. Folder Conventions

### Route folders

Every public page gets its own route folder with a local `components/` directory. That keeps page-specific composition close to the route and avoids dumping everything into global shared folders.

Examples:

- `app/(storefront)/ready-to-wear/components/product-grid.tsx`
- `app/(storefront)/ready-to-wear/[slug]/components/product-media.tsx`
- `app/(storefront)/custom/[slug]/components/inquiry-panel.tsx`

### Shared components

Only components reused across multiple routes belong in `/components`, for example:

- navigation
- footer
- mobile menu
- section headers
- shared product cards
- quantity controls
- cart drawer
- form fields
- shared motion wrappers

### Shared functions

All cross-project helpers that are not page-specific go into `lib/common.ts`.

Expected contents:

- currency formatting
- percentage helpers
- slug helpers
- title case / sentence case formatting
- text truncation
- measurement formatting
- date formatting
- image key to public URL conversion
- number normalization

Rule:

- if a helper is generic and used in 2+ domains, move it to `lib/common.ts`
- if it is domain-specific, keep it near that domain in `lib/queries`, `lib/actions`, or `lib/models`

## 6.1 Shared Styling Conventions

Shared styling must be standardized. Repeated visual patterns should not be rewritten ad hoc across routes.

### Core rule

Any shared CSS should be implemented through Tailwind CSS v4 utilities, shared utility patterns, or project-level custom classes defined once and reused consistently.

### Typography rule

If a heading style appears in multiple places, it must use the same shared class name or shared Tailwind composition. The same applies to:

- headings
- section titles
- body descriptions
- captions
- labels
- overlines / eyebrows
- CTA text

Examples of intended shared naming:

- `.type-hero`
- `.type-display`
- `.type-h1`
- `.type-h2`
- `.type-body-lg`
- `.type-body`
- `.type-caption`
- `.type-eyebrow`

### Composition rule

- do not restyle the same semantic pattern separately in each page
- do not duplicate long utility strings for repeated text treatments
- extract repeated text styling into shared classes or shared component variants
- if a pattern is reused in 2+ places, promote it to shared styling

### Where shared styling should live

- global typography and repeated visual tokens in `app/globals.css`
- reusable component variants in shared components under `/components`
- page-only one-off layout styling can remain local if it is truly unique

### Practical rule for implementation

If a heading on one page and a heading on another page are visually the same, they should use the same class name. If a description block repeats, it should use the same class name. Shared appearance means shared styling contract.

## 7. Service Layer Plan

### MongoDB

Use a single cached Mongoose connection in `lib/db.ts`.

Recommended contract:

```ts
MONGODB_URI=
MONGODB_DB_NAME=rungsang
```

Implementation notes:

- keep `MONGODB_URI` mandatory
- make `MONGODB_DB_NAME` configurable instead of hardcoding the db name
- disable command buffering
- cache connection on `globalThis`

### Cloudflare R2

Create `lib/r2.ts` around `@aws-sdk/client-s3`.

Recommended contract:

```ts
S3_ENDPOINT=
S3_BUCKET_NAME=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
NEXT_PUBLIC_S3_URL=
```

Implementation notes:

- sanitize endpoint before client creation
- use `region: "auto"`
- use `forcePathStyle: true`
- export helpers:
  - `uploadPublicImage`
  - `deleteObject`
  - `getPublicImageUrl`
  - `buildObjectKey`

### Resend

Create `lib/resend.ts`.

Recommended contract:

```ts
RESEND_API_KEY=
RESEND_FROM_EMAIL=
RESEND_ADMIN_EMAIL=
```

Implementation notes:

- use the official `resend` SDK
- create dedicated senders:
  - order confirmation
  - admin order notification
  - custom inquiry confirmation
  - admin inquiry notification

## 7.1 State Management Plan

Use Zustand for client-side state where local React state becomes brittle or needs cross-route coordination.

### Why Zustand here

- lightweight and predictable for cart and UI state
- works well with App Router client islands
- avoids over-centralizing server data that should stay on the server
- supports incremental pagination state without forcing a heavier client cache layer

### Zustand scope

Use Zustand for:

- cart state
- mobile nav / drawer state
- gallery lightbox state
- product media viewer state
- incremental list state for “load more” pages

Do not use Zustand for:

- primary source-of-truth database fetching in server components
- static content that can stay server-rendered
- admin CRUD data that is better handled by server actions + revalidation

### Planned stores

- `stores/cart-store.ts`
- `stores/ui-store.ts`
- `stores/catalog-store.ts`
- `stores/gallery-store.ts`

### Store conventions

- separate state and actions in the exported type contract
- selectors should be used in consuming components to reduce rerenders
- keep server-fetched initial payloads hydrated into the store instead of refetching blindly on mount
- no business logic in presentational components if it can live in a store action or shared helper

## 8. Data Model Plan

### Collections

`products`

- `type`: `ready_to_wear | custom`
- `slug`
- `title`
- `subtitle`
- `description`
- `price`
- `startingPrice`
- `status`
- `leadTime`
- `featured`
- `tags`
- `collectionId`
- `coverImage`
- `gallery`
- `details`
- `sizeOptions`
- `fabricNotes`
- `careNotes`
- `seo`

`collections`

- `slug`
- `title`
- `description`
- `type`
- `heroImage`
- `featured`
- `sortOrder`

`gallery_entries`

- `slug`
- `title`
- `image`
- `caption`
- `alt`
- `category`
- `sortOrder`
- `featured`

`orders`

- `orderNumber`
- `customer`
- `items`
- `totals`
- `status`
- `paymentStatus`
- `shippingAddress`
- `notes`
- `createdAt`

`custom_inquiries`

- `customer`
- `productId`
- `referenceImages`
- `notes`
- `budget`
- `timeline`
- `status`
- `createdAt`

`site_content`

- homepage sections
- atelier story content
- gallery intro copy
- footer / contact content

### Modeling decision

Use one `products` collection with a `type` discriminator instead of two separate collections. That keeps cards, search, admin CRUD, and slug handling simpler while still allowing custom-only fields.

## 9. UI System Plan

### Typography

- use `next/font`
- choose one serif for headlines and one sans for UI/body
- keep any highly expressive script accent limited to hero/editorial callouts

### Color system

Base tokens should reflect Stitch:

- warm paper background
- secondary warm surface
- charcoal text
- muted rose / pink accent
- gold/champagne support tone

Current implementation source:

- [app/globals.css](C:\My Files\My Work\My Projects\rungsang\app\globals.css)

Implemented token groups:

- paper / surface layers
- ink / muted text
- outline / subtle borders
- brand pink scale
- accent gold scale
- semantic aliases like `--surface`, `--text-primary`, and `--brand-gradient`

### Motion

Use subtle motion only:

- staggered reveal for hero text and imagery
- soft parallax or sticky section depth in editorial sections
- restrained image hover / media reveal
- subtle cart drawer and mobile menu transitions

No noisy perpetual animation.

## 10. `shadcn/ui` Usage Plan

Initialize `shadcn/ui` first because `components.json` does not exist yet.

Use native shadcn primitives for:

- `button`
- `sheet`
- `dialog`
- `drawer`
- `form`
- `input`
- `textarea`
- `select`
- `label`
- `separator`
- `breadcrumb`
- `table`
- `badge`
- `tabs`
- `accordion`
- `tooltip`
- `carousel` only if it materially improves gallery/product media

Do not force shadcn primitives where custom editorial layout is the point. The visual system should be custom, while the behavioral primitives come from shadcn.

## 11. Shared Component Inventory

### Global shared

- `SiteHeader`
- `SiteFooter`
- `MobileNavSheet`
- `CartDrawer`
- `SectionEyebrow`
- `EditorialHeading`
- `RichMedia`
- `ProductCard`
- `PriceBlock`
- `QuantitySelector`
- `NewsletterForm` if needed
- `EmptyState`

### Commerce shared

- `ProductGrid`
- `ProductGallery`
- `VariantSelector`
- `AddToCartButton`
- `OrderSummary`
- `CheckoutForm`
- `StatusBadge`

### Admin shared

- `AdminShell`
- `AdminSidebar`
- `MetricCard`
- `DataTable`
- `SearchFilterBar`

## 12. Page-by-Page Build Plan

### `/`

Responsibilities:

- poster-like hero
- featured RTW products
- custom couture entry section
- gallery excerpt
- atelier story excerpt
- final conversion CTA

### `/atelier-story`

Responsibilities:

- narrative-led layout
- craftsmanship/process sections
- full-bleed imagery and quote blocks
- bridge back to custom and gallery

### `/gallery`

Responsibilities:

- editorial image grid
- optional category filters
- immersive lightbox or modal view if needed
- incremental “load more” behavior with prefetch of the next image batch before the user taps

### `/ready-to-wear`

Responsibilities:

- list/filter/sort products
- collection intro
- responsive grid without generic marketplace feel
- incremental pagination via load-more instead of dumping the full catalog at once
- prefetch the next batch before the button press when the user nears the end of the current grid

### `/ready-to-wear/[slug]`

Responsibilities:

- product gallery
- title, pricing, sizes, details
- add-to-cart flow
- related products

### `/custom`

Responsibilities:

- explain bespoke process
- route users to gallery and inquiry
- clarify lead time / consultation expectations

### `/custom/gallery`

Responsibilities:

- showcase custom work
- support inspiration browsing
- incremental load-more behavior with ahead-of-click prefetch

### `/custom/[slug]`

Responsibilities:

- design story
- material/process notes
- inquiry-first CTA
- optional measurement/request form

### `/checkout`

Responsibilities:

- line items
- shipping/contact form
- order summary
- submit order

### `/thank-you`

Responsibilities:

- confirmation state
- next-step messaging
- order reference

### `/admin`

Responsibilities:

- quick metrics
- orders summary
- inquiry summary
- content/media shortcuts

## 13. API / Server Action Plan

### Route handlers

Use `app/api/.../route.ts` for:

- image uploads
- signed upload or media management endpoints
- admin data endpoints if needed
- webhook handlers in the future

### Server actions

Use server actions for:

- checkout submit
- custom inquiry submit
- admin CRUD forms
- cart/order mutations if they stay form-driven

Rule:

- keep upload and external HTTP style endpoints in route handlers
- keep mutation-heavy form workflows in server actions

## 13.1 Incremental Loading Strategy

The goal is to keep first render light while making “load more” feel immediate.

### Pages that should use it

- `/gallery`
- `/ready-to-wear`
- `/custom/gallery`
- optionally homepage featured rails if they become long

### Strategy

1. Server-render the initial slice.
2. Hydrate that initial slice into a small Zustand store.
3. Prefetch the next slice before click:
   - on button visibility using `IntersectionObserver`
   - on hover/focus of the load-more trigger
   - optionally after the current slice settles on screen
4. On click, append prefetched items immediately if available.
5. Start prefetching the following slice right after append.

### Data contract

Each incremental feed should expose:

- `items`
- `nextCursor` or `nextPage`
- `hasMore`

### Implementation notes

- prefer cursor-based pagination over offset once data is live in MongoDB
- keep the first page server-rendered for SEO and perceived speed
- use route handlers for cursor-based fetch endpoints if the client needs direct page fetches
- alternatively use server actions if the final interaction model stays form-driven, but route handlers are cleaner for client-side “load more”
- preload only one page ahead to avoid unnecessary payload growth
- cancel or ignore stale prefetches when filters/sort order change

### Zustand feed shape

Suggested shape:

```ts
type PaginatedFeedState<T> = {
  items: T[]
  nextCursor: string | null
  hasMore: boolean
  prefetched: T[] | null
  prefetchedCursor: string | null
  isLoading: boolean
  isPrefetching: boolean
}
```

Use generic helpers for feed stores, then wrap them in route-specific selectors.

## 14. SEO / Metadata Plan

Create reusable metadata helpers in `lib/seo.ts` for:

- site-wide metadata
- product metadata
- collection metadata
- gallery metadata
- OG image defaults

Also add:

- `sitemap.ts`
- `robots.ts`

## 15. Implementation Phases

### Phase 1. Foundation

- initialize shadcn
- set up fonts, color tokens, spacing tokens
- replace starter app shell
- add root/storefront/admin layouts
- add `lib/common.ts`, `lib/db.ts`, `lib/r2.ts`, `lib/resend.ts`
- add base types and env parsing
- add Zustand and establish store/type conventions

### Phase 2. Public shell

- header
- footer
- mobile nav
- cart shell
- shared section primitives

### Phase 3. Core storefront pages

- home
- atelier story
- gallery
- ready-to-wear listing

### Phase 4. Commerce detail pages

- RTW detail
- custom landing
- custom gallery
- custom detail

### Phase 5. Transaction flow

- cart
- checkout
- thank-you
- Resend emails

### Phase 6. Admin foundation

- admin shell
- dashboard
- auth guard

### Phase 7. Content/data integration

- Mongo models
- R2 uploads
- live data wiring

## 16. Agent Conventions

If we split implementation across agents, use this ownership model.

### Explorer agents

- `Explorer: Config`
  - verifies env contracts, existing patterns, package choices
- `Explorer: Screens`
  - maps Stitch screens to route/component requirements
- `Explorer: Data`
  - reviews schema and action wiring before CRUD implementation

### Worker agents

- `Worker: Foundation`
  - owns `app/layout.tsx`, `app/globals.css`, `lib/env.ts`, `lib/common.ts`, base tokens
- `Worker: Storefront`
  - owns `app/(storefront)` public pages and page-local components
- `Worker: Commerce`
  - owns cart, checkout, email, and product detail actions
- `Worker: Admin`
  - owns `app/(admin)` shell and dashboard pages
- `Worker: Data`
  - owns models, db connection, R2 integration, query/actions layer

### Agent rules

- no overlapping write ownership
- shared primitives only change by agreement
- do not move another worker’s files unless required
- each worker must report changed files and unresolved risks

## 17. Skill Conventions

Skills to use during implementation:

- `frontend-skill`
  - required for homepage, story, gallery, and major visual sections
- Next.js docs via `nextjs_docs`
  - required for any routing, layout, metadata, caching, or route-handler decisions
- `imagegen`
  - optional only if we need temporary visual placeholders or editorial textures not provided by brand assets

## 18. Immediate Next Actions

1. Initialize `shadcn/ui` and establish design tokens.
2. Add foundation libs: `common.ts`, `db.ts`, `r2.ts`, `resend.ts`, `env.ts`.
3. Replace the starter `app/page.tsx` with the real storefront route structure.
4. Build the public shell before any CRUD or admin work.
5. Keep admin minimal until storefront quality is locked.

## 19. Open Business Questions

These should be answered before deeper backend implementation:

- Are custom products inquiry-only, or can they take deposits / direct checkout?
- Is checkout COD, manual confirmation, or online payment later?
- Do you want guest checkout only, or customer accounts later?
- Does admin need image upload + reorder from day one?
- Will gallery entries be independent content records or pulled from products/custom designs?
