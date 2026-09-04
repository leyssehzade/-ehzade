# ŞEHZADE Next.js Rebuild Specification

Status: implementation handoff; documentation only  
Snapshot date: 2026-08-14  
Source of truth inspected: the current working tree, including its uncommitted localization changes

## 1. Purpose and scope

This document describes the current ŞEHZADE furniture site as business behavior and data, then defines the approved target architecture for a rebuild with Next.js, React, Tailwind CSS, shadcn/ui, Cloudflare Workers, Cloudflare D1, and Cloudflare-hosted media.

This is not a line-by-line conversion plan. The implementation agent should recreate the same brand, visual hierarchy, content, and business flows with idiomatic React components and a normalized data layer. The following are the only approved intentional platform changes at this stage:

- replace the static HTML/vanilla-JavaScript runtime with Next.js and React;
- replace hand-authored CSS with Tailwind tokens and shadcn/ui primitives while preserving the visible design;
- move product, project, store, and media metadata into Cloudflare D1;
- move repository-hosted images and video into Cloudflare R2 and serve optimized image variants through Cloudflare Images;
- deploy the full-stack Next.js application to Cloudflare Workers with reproducible CI/CD;
- fix the concrete data-integrity and i18n defects listed in section 15.

All other behavioral changes remain unapproved. The implementation agent must consult [CODEBASE_AUDIT.md](./CODEBASE_AUDIT.md) and must not silently “improve” audited behavior without an explicit follow-up decision.

## 2. Evidence labels and runtime limitation

The following labels are used throughout both handoff documents:

- **Static-confirmed**: directly established from source, Git history, data parsing, syntax checks, or on-disk asset checks.
- **Requires runtime verification**: inferred from DOM, CSS, or event-handler code, but not exercised in a browser. No browser session was available during this investigation.
- **Requires external configuration**: cannot be established from this repository and needs Cloudflare dashboard or account information.
- **Target decision**: prescribed architecture for the rebuild, not a claim about current behavior.

All interaction descriptions in sections 6 through 9 are **requires runtime verification** unless the paragraph explicitly says it is static-confirmed. The event flow is accurately transcribed from the code, but visual placement, popup behavior, focus behavior, responsive overlap, and browser compatibility have not been observed.

## 3. Current application inventory

### 3.1 Current technology and files

**Static-confirmed.** The current site is a zero-build static application:

- `index.html`: home page;
- `products.html`: category-filtered product listing;
- `product.html?id=<product-id>`: product detail;
- `magaza-bul.html`: store finder;
- `partials/header.html` and `partials/footer.html`: fetched and injected at runtime;
- `app.js`: 59 product records, 3 project records, rendering, filtering, ordering, search, modal, catalog, and detail-page logic;
- `stores.js`: 12 store records;
- `magaza-bul.js`: province combobox and store lookup;
- `locales/{tr,en,ar}.json` and `js/i18n.js`: client-side translations and RTL switching;
- `before-after-slider.js`: the interactive home hero;
- `styles.css`: the complete design system and responsive rules;
- `server.js` and `start_server.ps1`: development-only static servers;
- `_headers`: static-host cache rules;
- 83 raster images under `images/` (81 JPEG and 2 WebP), totaling 57,400,688 bytes;
- one installation video, `videos/240-3.mp4`, totaling 10,061,871 bytes;
- one externally hosted Google Drive catalog PDF URL.

All eight JavaScript files pass `node --check`. All four JSON files parse successfully. All 79 unique product image references resolve to files on disk.

### 3.2 Current data quantities

| Domain | Quantity | Notes |
|---|---:|---|
| Products | 59 | Seven populated leaf categories |
| Product image references | 79 unique | All exist on disk |
| Projects | 3 | Six external Unsplash image URLs |
| Stores | 12 | 6 domestic, 2 outlet, 4 international |
| Turkish provinces | 81 | `turkey-cities.json` also contains district arrays |
| UI locales | 3 | Turkish, English, Arabic |
| Local raster images | 83 | 79 product, 2 hero, about image, logo |

## 4. Non-negotiable business and brand rules

### 4.1 Commerce model

- The site is a catalog and lead-generation experience, not checkout or e-commerce.
- Do not display prices, currencies, discounts, carts, or payment flows.
- Do not add favorites, wishlists, or heart controls.
- A product inquiry is sent through WhatsApp; no order is persisted by the current application.
- The current primary phone and WhatsApp number is `+90 552 579 51 51`, E.164 digits `905525795151`.
- The contact email is `info@sehzademobilya.com.tr`.
- The catalog label is “2026” and currently opens a Google Drive download URL.
- Product readiness is represented by `leadTime`; every current product contains `24 Saat`. Product cards separately hard-code “1 Günde Hazır,” which is semantically the same duration but a distinct string.

### 4.2 Brand content

- Brand: ŞEHZADE / Şehzade Mobilya.
- Positioning: premium Scandinavian-style furniture manufacturer serving homes, hotels, restaurants, and architectural projects.
- Home page consists of a full-screen before/after hero, a decorative divider, a two-column About section, and the footer.
- Product families currently represented are youth-room sets and components, dining chairs, and dining tables.
- Project records are presented as architectural portfolio work.
- Store discovery is province-first and offers WhatsApp and Google Maps directions.

### 4.3 Languages and direction

- Supported language identifiers: `tr`, `en`, `ar`.
- Default language: `tr`.
- Current persistence key: `site_lang` in `localStorage`.
- Arabic sets `dir="rtl"`; Turkish and English set `dir="ltr"`.
- Current Latin body font: Inter. Current Latin heading font: Playfair Display.
- Current Arabic body stack: Tajawal, Cairo, Almarai, then Inter. Current Arabic heading stack: Amiri, Scheherazade New, then Playfair Display.
- Target rebuild must render the chosen language on the server. A locale cookie should become the SSR source of truth; the old `localStorage` value may be read once as a migration fallback. URL-prefix localization is not required unless separately approved.

## 5. Visual design specification

### 5.1 Design tokens

| Token | Current value | Intended use |
|---|---|---|
| Primary | `#4A0E17` | Burgundy brand surfaces, headings, primary buttons |
| Secondary | `#7A1B28` | Hover and secondary emphasis |
| Accent | `#C89D67` | Warm gold ornaments and highlights |
| Page background | `#FAFAF7` | Warm off-white canvas |
| Card | `#FFFFFF` | Cards, dialogs, sticky header |
| Main text | `#3A0B12` | Primary copy |
| Muted text | `#6E555A` | Descriptions and metadata |
| Light text | `#9B8287` | Tertiary labels |
| Border | `#EFE6E7` | Default dividers and outlines |
| Border hover | `#DFC8CB` | Interactive borders |
| Success | `#2E7D32` | Success semantics |
| WhatsApp | `#25D366` | WhatsApp-only actions |

Radii are 6 px, 8 px, 12 px, and pill (`9999px`). The content maximum is 1,360 px. The desktop header height is 84 px. Shadows use burgundy-tinted low-opacity layers rather than neutral black.

### 5.2 Layout and motion

- Desktop header is transparent over the home hero and becomes a white, blurred sticky header after 30 px of scrolling.
- Inner pages always use the solid header state.
- Home hero occupies the viewport with a minimum desktop height of 640 px and a mobile minimum of 480 px.
- Hero copy is left-aligned over a dark left-to-right gradient, with a gold uppercase eyebrow, white Playfair headline, muted white body copy, and pill CTAs.
- Hero elements reveal vertically with staggered delays; the background performs a cinematic push-in. Honor `prefers-reduced-motion`.
- About is an image/text split at desktop and stacked on screens below 900 px. The image reveals on intersection.
- Product listing is sidebar plus grid on desktop; mobile uses a category drawer and a two-column card grid.
- Modals are centered, blurred-backdrop surfaces; mobile modals are top-aligned above the fixed bottom navigation.
- Mobile bottom navigation appears below 992 px. The desktop navigation collapses below 768 px.

### 5.3 Tailwind and shadcn/ui mapping

Use Tailwind theme variables backed by CSS custom properties. Map the current primitives as follows:

| Current concept | Target primitive |
|---|---|
| Buttons and icon buttons | shadcn `Button` variants |
| Product/project cards | semantic React components using shadcn `Card` |
| New/bestseller labels | shadcn `Badge` |
| Search, project, product, catalog, installation, WhatsApp overlays | shadcn `Dialog` |
| Mobile main menu and category menu | shadcn `Sheet` |
| Language picker | shadcn `DropdownMenu` |
| Province picker | shadcn `Command`/`Popover` combobox pattern |
| Toast | shadcn `Sonner` or `Toast`, selected once for the app |
| Long galleries/filter bars | shadcn `ScrollArea` where useful |

Preserve the visual result; do not carry forward inline `style` attributes or inline `onclick` handlers.

## 6. Route and page behavior

### 6.1 Required route compatibility

| Current URL | Target canonical route | Compatibility requirement |
|---|---|---|
| `/` or `/index.html` | `/` | Serve home; permanently redirect `/index.html` only after validation |
| `/products.html?cat=X` | `/products?cat=X` | Preserve the category query exactly through redirect |
| `/product.html?id=X` | `/products/X` | Resolve the same product ID; preserve unknown-product handling |
| `/magaza-bul.html` | `/stores` or `/magaza-bul` | Final public naming needs owner approval |
| `/magazalarimiz` | same store canonical | Preserve the current redirect alias |

Do not attach the production domain until legacy redirects, query preservation, and analytics/SEO implications are verified.

### 6.2 Home page

**Requires runtime verification.** Expected interaction from source:

- Header overlays the hero, then switches to the solid state on scroll.
- Hero uses `hero dis.jpg` as “Öncesi” and `hero ic.jpg` as “Sonrası,” initially split at 50%.
- Pointer drag changes the comparison from 0–100%. Keyboard controls are left/right by 5, Shift+left/right by 10, Home to 0, and End to 100.
- Primary hero CTA navigates to all products. Secondary CTA scrolls to About.
- About contains the current three marketing paragraphs and `about-hakkimda.webp`.
- Header and mobile actions expose product search, catalog, installation video, projects, products, store finder, About, contact, language, and WhatsApp.

### 6.3 Product listing

**Static-confirmed logic; rendered interaction requires runtime verification.**

- Read `cat` from the query string; default to `All`.
- `All` returns every product in insertion/sort order.
- Parent category `Genç Odası` returns products whose category is one of: `Genç Odası`, `Genç Odası Takımı`, `Çalışma Masası`, `Şifonyer`, `Komodin`, `Dolap`.
- Parent category `Yemek Odası` returns products whose category is one of: `Yemek Odası`, `Yemek Odası Takımları`, `Sandalyeler`, `Yemek Masaları`.
- Any other category is an exact category-name match.
- Filter buttons update their active state, title, result count, and parent-category expansion.
- Selecting a leaf on mobile closes the drawer. Selecting a parent toggles the nested choices and leaves the drawer open.
- A product card shows main image, new/bestseller badges, category, first material, title, two-line description, readiness text, detail action, and WhatsApp action.
- Clicking a card navigates to product detail. The WhatsApp button stops propagation.
- Empty categories show a localized no-results message.

The target D1 category tree should replace the two hard-coded category arrays while returning the same result sets.

### 6.4 Product detail

**Static-confirmed logic; gallery and action behavior requires runtime verification.**

- Resolve the product by exact ID.
- If no product exists, show the current “Ürün Bulunamadı” state and link to all products. The target route should additionally return a real 404 status.
- Set the document title from the localized product title.
- Render an ordered gallery. The first image is the initial main image; clicking a thumbnail replaces it and updates the active state.
- Render category, new/bestseller badges, title, subtitle, lead time, width, height, depth, ordered materials, description, and WhatsApp inquiry action.
- Related products exclude the current product, then include products where either the exact category matches or the first material string matches; retain the first four in database sort order.

### 6.5 Store finder

**Static-confirmed lookup logic; combobox visuals and generated-link behavior require runtime verification.**

- Load the 81 Turkish provinces.
- On focus, show all provinces; on input, filter by substring.
- Matching is Turkish-locale lowercased and optionally diacritic-insensitive. The map is `ç→c`, `ğ→g`, `ı/I/İ/i→i`, `ö→o`, `ş→s`, `ü→u`.
- Arrow keys move the active option; Enter selects; Escape/Tab close; outside click closes and clears an invalid typed value.
- On province selection, filter stores by exact city name.
- Current parity behavior selects and renders only the first matching store, even if the city has several. This is an audited issue; do not decide the corrected UX without approval.
- Store card includes name, domestic/outlet/international badge, address, district/city, phone, mobile phone, WhatsApp link stripped to digits, and Google Maps directions using latitude/longitude.
- A province with no store shows “Bu adreste mağazamız yoktur.”

### 6.6 Shared navigation and footer

**Requires runtime verification.**

- Header contains logo, Home, Products mega menu, About, Projects, Store Finder, Contact, search, catalog, installation, language, and mobile-menu actions.
- The mega menu contains Bedroom, Dining Room, Youth Room, and Individual Products columns. Some links lead to currently empty categories; preserve parity until the audit decision is made.
- Footer contains brand summary, WhatsApp, email, quick links, category links, factory address, contact details, business hours, copyright, and FSC/ISO statements.
- Mobile drawer repeats primary navigation and category shortcuts.
- Mobile bottom bar includes Products, Home, optional Projects, and WhatsApp. `SHOW_PROJECTS_TAB` is currently `false`, so Projects is hidden by JavaScript.

### 6.7 Dormant product overlays and common modal mechanics

**Static-confirmed call graph; reachability and modal behavior require runtime verification.**

- Product-catalog and quick-view dialog markup and functions exist, but no current navigation or card call site invokes `openProductsModal` or `openQuickView`.
- If called, the product-catalog dialog uses the same `All`, parent-group, and exact-leaf filtering rules as the listing page. Its cards navigate to product detail and expose WhatsApp inquiry.
- If called, quick view resolves an exact product ID, selects localized title/subtitle/category/materials/dimensions where available, renders the main image plus ordered thumbnails, lead time, three dimensions, and WhatsApp action, then applies UI translations and opens the dialog.
- Quick view does not render product description, materials, weight, specs, rating, reviews, or stock despite resolving some of that data.
- Common `openModal`/`closeModal` behavior only adds/removes the `active` class. Clicking the backdrop closes a modal only when the exact backdrop, not a child, receives the click.
- Installation close is special-cased to pause the video. Other dialogs do not lock body scroll, manage focus, or close on Escape in the current source.
- Toasts append to the fixed container, remain for 3.5 seconds, fade/translate for 300 ms, and are then removed.

Whether to carry the dormant product catalog and quick view into the target UI requires an owner decision. Their current data/logic is documented here so that omitting them is deliberate rather than accidental.

## 7. Cross-cutting business flows

### 7.1 Search

**Static-confirmed algorithm; modal rendering requires runtime verification.**

- Trim and lowercase the query.
- An empty query clears results.
- Match when query is a substring of Turkish `title`, `category`, or any material.
- Show image, title, category, and readiness for every match in original product order.
- Clicking a result navigates to product detail.
- No fuzzy search, tokenization, ranking, pagination, analytics, or server persistence exists.

Target parity should search the active locale over localized title/category/materials, with Turkish behavior retained for Turkish. This locale correction is approved by section 15.

### 7.2 WhatsApp product inquiry

**Static-confirmed message construction; popup behavior requires runtime verification.**

Input is a product ID. Unknown IDs are ignored. The Turkish message template is:

```text
Merhaba ŞEHZADE Mobilya,

Aşağıdaki ürün için sipariş vermek istiyorum:

📦 Ürün: {localized product title}

Sipariş süreci ve detaylar hakkında bilgi verebilir misiniz?
```

The current code always uses the Turkish product title and message, constructs `https://api.whatsapp.com/send?phone=905525795151&text={encoded message}`, writes the message into a preview, assigns the URL to the direct-launch button, opens the WhatsApp modal, and also calls `window.open` immediately. Copy uses the Clipboard API in secure contexts and falls back to a temporary textarea plus `document.execCommand('copy')`.

For the rebuild, localize the message in all three locales, keep one deliberate launch action, keep copy fallback only where needed, and retain the phone in one validated setting rather than duplicating it.

### 7.3 Project portfolio

**Static-confirmed data join; modal behavior requires runtime verification.**

- Render all three projects in order.
- Card shows hero image, location, year, title, and client.
- Detail shows category, year, title, location, architect, hero, description, scope, and featured products.
- Featured products are joined by exact product ID; a missing product is silently omitted.
- Clicking a featured product navigates to its detail page.

### 7.4 Catalog download

**Static-confirmed handler; new-window/download behavior requires runtime verification.**

- Current URL: `https://drive.google.com/uc?export=download&id=17pfNE_z0O2GJWfcDRgI9cZtFGp30CzcU`.
- Current header and mobile actions open the URL directly and show “✓ 2026 Kataloğu İndiriliyor...” for 3.5 seconds.
- A catalog form asks for name and corporate email, but the submit handler does not read, submit, or persist those fields; it only opens the same URL.
- The rebuild must not invent lead capture. Whether to delete the form or implement consent-backed persistence requires owner approval.
- The PDF should ultimately move to R2 with a stable custom-domain URL if the owner supplies the source file.

### 7.5 Installation video

**Static-confirmed handler; playback requires runtime verification.**

- Opening resets `currentTime` to 0 and attempts autoplay.
- Closing or closing the parent modal pauses playback.
- Source is `videos/240-3.mp4`.
- Target storage is R2; preserve controls and metadata preload.

### 7.6 Localization lifecycle

**Static-confirmed algorithm; end-to-end switching requires runtime verification.**

- Determine initial locale from `localStorage.site_lang`, accepting only `tr`, `en`, or `ar`.
- Fetch `locales/{lang}.json`, cache in memory, and update `[data-i18n]` text plus `[data-i18n-attr]` attributes.
- Missing non-Turkish keys fall back to the loaded Turkish dictionary; missing Turkish keys leave existing DOM copy unchanged in most paths.
- Wait for fetched header/footer partials before applying translations.
- Update `html[lang]`, `html[dir]`, dropdown active state, and language-button text.
- Language cycle order is `tr → en → ar → tr`, although the visible UI uses explicit dropdown choices.

Target behavior must use server-rendered messages, a type/key parity check in CI, and localized product/project data from D1. Do not depend on client-side DOM mutation.

## 8. Current data contracts

### 8.1 Product record

Every current product has these fields:

| Field | Current type | Meaning/use |
|---|---|---|
| `id` | string | Unique public identifier and detail-route key |
| `title` | string | Turkish display title |
| `subtitle` | string | Turkish short subtitle |
| `category` | string | Exact Turkish leaf category |
| `rating` | number | Present but not rendered |
| `reviewsCount` | integer | Present but not rendered |
| `isNew` | boolean | Controls “Yeni” badge |
| `isBestseller` | boolean | Controls “Çok Satan” badge |
| `inStock` | boolean | Present but not rendered; all are true |
| `leadTime` | string | Detail/quick-view duration; all `24 Saat` |
| `image` | path string | Main image; duplicated as gallery position 0 |
| `gallery` | ordered string array | One, three, or five images |
| `materials` | ordered string array | Card uses index 0; detail displays all |
| `fabrics` | array | Present but empty and unused |
| `dimensions` | object | String values `width`, `height`, `depth` |
| `weight` | string | Present but unused |
| `description` | string | Card/detail body text |
| `specs` | ordered object array | `{label,value}`; present but unused |
| `i18n.en`/`i18n.ar` | object | Optional localized title, subtitle, category, description, materials, dimensions |

### 8.2 Project record

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Unique project key |
| `title` | string | Project title |
| `category` | string | Project type |
| `location` | string | City/country display string |
| `year` | four-character string | Display year |
| `scope` | string | Manufacturing scope |
| `heroImage` | URL | Card/detail image |
| `gallery` | ordered URL array | Present; only hero is rendered today |
| `client` | string | Client display name |
| `architect` | string | Architect display name |
| `description` | string | Project summary |
| `featuredProducts` | product-ID array | Many-to-many join to products |
| `i18n` | optional object | Present on only one project and currently invalid |

### 8.3 Store record

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Unique store key |
| `name` | string | Store name |
| `region_type` | enum | `domestic`, `outlet`, `international` |
| `city` | string | Exact lookup key for domestic stores |
| `district` | string | Display district |
| `address` | string | Full display address |
| `phone` | string | Formatted landline |
| `mobile_phone` | string | Formatted mobile and WhatsApp source |
| `latitude`/`longitude` | number | Google Maps destination |

### 8.4 Translation dictionary

Locale JSON is nested and dot-addressed. Major roots are `siteName`, `meta`, `header`, `home`, `products`, `product`, `storeFinder`, and `footer`. Target CI must flatten all dictionaries and require identical key sets and identical value types for every supported locale.

## 9. Target application architecture

### 9.1 Runtime

Use the Next.js App Router with TypeScript and React Server Components by default. Client components are limited to the hero slider, dialogs/sheets, category controls, search UI, gallery selection, language dropdown, clipboard/WhatsApp action, and province combobox.

Deploy to Cloudflare Workers with the current `@opennextjs/cloudflare` adapter. Cloudflare’s current Next.js guide lists App Router, RSC, SSG, SSR, ISR, Server Actions, streaming, and image optimization through Cloudflare Images as supported: <https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/>.

Do not use the legacy `@cloudflare/next-on-pages` path. Commit `package.json`, lockfile, `wrangler.jsonc`, adapter config, TypeScript config, Tailwind config, lint/test scripts, and migrations.

### 9.2 Suggested source layout

```text
app/
  layout.tsx
  page.tsx
  products/page.tsx
  products/[id]/page.tsx
  stores/page.tsx
  api/search/route.ts              # only if client index is not sufficient
components/
  layout/
  home/
  products/
  projects/
  stores/
  shared/
db/
  queries/
  migrations/
  seed/
i18n/
  messages/
  config.ts
lib/
  cloudflare.ts
  media.ts
  whatsapp.ts
  validation.ts
public/
  favicon.svg                      # only tiny app-shell assets, no catalog photography
```

### 9.3 Server/client boundaries

- Query D1 in server components or server-only query modules.
- Render product and project text on the server for correct first paint and metadata.
- Pass only the data needed by an interactive client island.
- Do not expose D1 or R2 credentials; use Cloudflare bindings.
- Do not create public mutation endpoints in the initial rebuild. Product/project/store updates remain migration/seed operations until an admin workflow is explicitly commissioned.
- Validate all D1 rows at the query boundary before rendering.

## 10. Cloudflare D1 schema

**Target decision.** D1 is the authoritative catalog database. Interface labels remain versioned, type-checked message files; business content and entities live in D1. The schema keeps current string dimensions because source values include both measurements and phrases such as “Modüler Takım.”

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE locales (
  code TEXT PRIMARY KEY CHECK (code IN ('tr', 'en', 'ar')),
  name TEXT NOT NULL,
  direction TEXT NOT NULL CHECK (direction IN ('ltr', 'rtl')),
  is_default INTEGER NOT NULL DEFAULT 0 CHECK (is_default IN (0, 1))
);

CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  parent_id TEXT REFERENCES categories(id) ON DELETE RESTRICT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1))
);

CREATE TABLE category_translations (
  category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  PRIMARY KEY (category_id, locale)
);

CREATE TABLE products (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  rating REAL,
  reviews_count INTEGER NOT NULL DEFAULT 0 CHECK (reviews_count >= 0),
  is_new INTEGER NOT NULL DEFAULT 0 CHECK (is_new IN (0, 1)),
  is_bestseller INTEGER NOT NULL DEFAULT 0 CHECK (is_bestseller IN (0, 1)),
  in_stock INTEGER NOT NULL DEFAULT 1 CHECK (in_stock IN (0, 1)),
  lead_time_hours INTEGER CHECK (lead_time_hours >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE product_translations (
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  width_text TEXT NOT NULL,
  height_text TEXT NOT NULL,
  depth_text TEXT NOT NULL,
  weight_text TEXT,
  lead_time_text TEXT NOT NULL,
  PRIMARY KEY (product_id, locale)
);

CREATE TABLE materials (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE material_translations (
  material_id TEXT NOT NULL REFERENCES materials(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  PRIMARY KEY (material_id, locale)
);

CREATE TABLE product_materials (
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  material_id TEXT NOT NULL REFERENCES materials(id) ON DELETE RESTRICT,
  position INTEGER NOT NULL,
  PRIMARY KEY (product_id, material_id),
  UNIQUE (product_id, position)
);

CREATE TABLE fabrics (
  id TEXT PRIMARY KEY
);

CREATE TABLE fabric_translations (
  fabric_id TEXT NOT NULL REFERENCES fabrics(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  PRIMARY KEY (fabric_id, locale)
);

CREATE TABLE product_fabrics (
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  fabric_id TEXT NOT NULL REFERENCES fabrics(id) ON DELETE RESTRICT,
  position INTEGER NOT NULL,
  PRIMARY KEY (product_id, fabric_id)
);

CREATE TABLE media_assets (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('image', 'video', 'document', 'logo')),
  provider TEXT NOT NULL CHECK (provider IN ('r2', 'cloudflare-images', 'external')),
  r2_key TEXT UNIQUE,
  cloudflare_image_id TEXT UNIQUE,
  external_url TEXT,
  mime_type TEXT,
  width INTEGER,
  height INTEGER,
  byte_size INTEGER,
  checksum_sha256 TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (r2_key IS NOT NULL OR cloudflare_image_id IS NOT NULL OR external_url IS NOT NULL)
);

CREATE TABLE media_asset_translations (
  asset_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  alt_text TEXT NOT NULL,
  PRIMARY KEY (asset_id, locale)
);

CREATE TABLE product_images (
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  asset_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  role TEXT NOT NULL CHECK (role IN ('main', 'gallery')),
  position INTEGER NOT NULL,
  PRIMARY KEY (product_id, asset_id),
  UNIQUE (product_id, position)
);

CREATE UNIQUE INDEX one_main_image_per_product
ON product_images(product_id) WHERE role = 'main';

CREATE TABLE product_specs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  UNIQUE (product_id, position)
);

CREATE TABLE product_spec_translations (
  spec_id INTEGER NOT NULL REFERENCES product_specs(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  label TEXT NOT NULL,
  value TEXT NOT NULL,
  PRIMARY KEY (spec_id, locale)
);

CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  year INTEGER NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1))
);

CREATE TABLE project_translations (
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  location TEXT NOT NULL,
  scope TEXT NOT NULL,
  client TEXT NOT NULL,
  architect TEXT NOT NULL,
  description TEXT NOT NULL,
  PRIMARY KEY (project_id, locale)
);

CREATE TABLE project_images (
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  asset_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  role TEXT NOT NULL CHECK (role IN ('hero', 'gallery')),
  position INTEGER NOT NULL,
  PRIMARY KEY (project_id, asset_id),
  UNIQUE (project_id, position)
);

CREATE TABLE project_products (
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  position INTEGER NOT NULL,
  PRIMARY KEY (project_id, product_id),
  UNIQUE (project_id, position)
);

CREATE TABLE provinces (
  code TEXT PRIMARY KEY,
  name_tr TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL
);

CREATE TABLE districts (
  id INTEGER PRIMARY KEY,
  province_code TEXT NOT NULL REFERENCES provinces(code) ON DELETE CASCADE,
  name_tr TEXT NOT NULL,
  UNIQUE (province_code, name_tr)
);

CREATE TABLE stores (
  id TEXT PRIMARY KEY,
  region_type TEXT NOT NULL CHECK (region_type IN ('domestic', 'outlet', 'international')),
  province_code TEXT REFERENCES provinces(code) ON DELETE RESTRICT,
  city_name TEXT NOT NULL,
  district_name TEXT NOT NULL,
  phone_display TEXT,
  phone_e164 TEXT,
  mobile_display TEXT,
  mobile_e164 TEXT,
  latitude REAL NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude REAL NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1))
);

CREATE TABLE store_translations (
  store_id TEXT NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  PRIMARY KEY (store_id, locale)
);

CREATE TABLE site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE site_content (
  key TEXT NOT NULL,
  locale TEXT NOT NULL REFERENCES locales(code) ON DELETE RESTRICT,
  value TEXT NOT NULL,
  PRIMARY KEY (key, locale)
);
```

Required indexes beyond primary/unique keys:

- `products(category_id, is_active, sort_order)`;
- `product_materials(material_id, product_id)`;
- `stores(province_code, is_active, sort_order)`;
- `projects(is_active, sort_order)`.

Use versioned SQL migrations. Cloudflare documents D1 migrations as ordered `.sql` files tracked in the database’s migration table: <https://developers.cloudflare.com/d1/reference/migrations/>.

## 11. Data migration rules

1. Parse the current working-tree `PRODUCTS`, `PROJECTS`, `STORES`, locale JSON, and province JSON into a deterministic seed manifest.
2. Validate before insert: unique IDs, required fields, exact translation key parity, foreign keys, E.164 phones, coordinate ranges, image existence, MIME, dimensions, byte size, and SHA-256 checksum.
3. Insert locales and category tree first, then products/materials/media, then projects and stores.
4. Preserve the current product order as `sort_order`; this order affects listing and related-product results.
5. Preserve every product ID as the public slug unless the owner approves a redirect map.
6. Preserve ordered material, gallery, spec, and featured-product positions.
7. Convert `24 Saat` to `lead_time_hours = 24` and store localized display strings for all locales.
8. Do not seed the invalid project/translation records described in section 15; correct them first.
9. Run seed checks against a local D1 database, then preview D1, before production.
10. Make the import idempotent with deterministic IDs and upserts or a controlled one-time migration.

## 12. Cloudflare media architecture

### 12.1 Approved target

- R2 bucket is the source of truth for product photography, hero/about assets, logo, installation video, and—when supplied—the catalog PDF.
- Use separate preview and production buckets.
- Use lowercase ASCII object keys without spaces, preferably content-versioned, for example `products/genc-takim-asli/main.<hash>.jpg`.
- Store only media IDs/keys and metadata in D1; never store binary media in D1.
- Serve production R2 through a custom media domain, not `r2.dev`. Cloudflare states that `r2.dev` is for development and that custom domains enable caching and controls: <https://developers.cloudflare.com/r2/buckets/public-buckets/>.
- Use the Cloudflare Images binding/Next image optimization for resize, crop, modern format, and quality negotiation. The Images binding can optimize raw bytes from R2: <https://developers.cloudflare.com/images/optimization/binding/>.

### 12.2 Required variants

| Use | Intended dimensions/behavior |
|---|---|
| Hero | responsive 16:9, up to 2,000 px wide, high visual quality |
| About | responsive 4:3, up to 1,400 px wide |
| Product card | square crop, 480/768/960 widths |
| Product detail | square contain/cover matching source intent, up to 1,600 px |
| Thumbnail | square 96/160 widths |
| Project card | landscape cover, 720/1,080 widths |
| Logo | preserve aspect and transparency; no photographic crop |

Use responsive `sizes`, stable intrinsic width/height, lazy loading below the fold, eager/high priority only for the two hero images and essential logo, and localized alt text. Do not check generated derivatives into Git.

### 12.3 Migration procedure

1. Inventory 83 local raster images and the video; record current path, owner entity, role, position, size, pixel dimensions, MIME, and checksum.
2. Rename through a manifest rather than altering source files in place.
3. Upload to preview R2 and verify remote checksum/metadata.
4. Exercise every media role through the Images transformation path.
5. Seed D1 media rows and associations.
6. Compare every product gallery and hero/about visual against the current page.
7. Upload to production R2, seed production D1, and warm only essential variants.
8. Remove large media from Git only after production cutover and rollback retention are approved.

## 13. Cloudflare deployment and CI/CD

### 13.1 Repository evidence and blocker

**Requires external configuration.** No `wrangler.toml`/`wrangler.jsonc`, `package.json`, lockfile, `.github/workflows`, or other deployment pipeline exists in this repository or its visible Git history. The current `_headers` file is the only hosting-specific artifact. The existing automatic deployment is therefore not reproducible from source and is presumed to be dashboard-managed.

The new app’s auto-deployment cannot be finalized until the owner provides all inputs listed in audit blocker `BLOCK-01`. Project name, production branch, environment variables, and build settings must not be guessed.

### 13.2 Intended safe cutover

1. Keep the current Pages deployment and production domain unchanged.
2. Create a separate preview Worker for the Next.js rebuild and connect it to a non-production branch.
3. Bind preview D1, preview R2, and Images; never bind preview code to production data.
4. Make pull requests run install, typecheck, lint, unit tests, locale/data validation, D1 migration validation, build, and preview deploy.
5. Make the confirmed production branch deploy only after required checks pass.
6. Apply production D1 migrations as an explicit, logged release step; do not let an arbitrary preview build mutate production.
7. Validate the Worker on its preview hostname, including redirects and media.
8. Attach the production custom domain only after acceptance sign-off.
9. Retain the old Pages project and a documented domain rollback procedure for the agreed rollback window.

Cloudflare Workers Builds can connect GitHub/GitLab and deploy on push: <https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/>. Whether to use that integration or a checked-in GitHub Actions workflow is an owner decision after the current dashboard details are supplied.

### 13.3 Environment matrix

| Resource | Preview | Production |
|---|---|---|
| Worker | separate name | confirmed production name |
| D1 | `sehzade-preview` placeholder only | `sehzade-production` placeholder only |
| R2 media | separate preview bucket | production bucket |
| Media domain | preview hostname | production custom hostname |
| Secrets/settings | preview values | production values |
| Branch | owner-supplied | owner-supplied |

Names above are illustrative labels, not approved Cloudflare resource names.

## 14. Content inventory for seed verification

### 14.1 Product counts

| Category | Count |
|---|---:|
| Genç Odası Takımı | 8 |
| Komodin | 8 |
| Şifonyer | 8 |
| Çalışma Masası | 8 |
| Dolap | 8 |
| Sandalyeler | 9 |
| Yemek Masaları | 10 |

Gallery cardinality is one image for 41 products, three for 10 dining tables, and five for 8 youth-room sets.

### 14.2 Product identifiers and main assets

| ID | Turkish title | Category | Current main filename | Gallery count |
|---|---|---|---|---:|
| `genc-takim-asli` | ASLI Genç Odası Takımı | Genç Odası Takımı | `ASLI TAKIM.jpg` | 5 |
| `genc-takim-atlas` | ATLAS Genç Odası Takımı | Genç Odası Takımı | `ATLAS TAKIM.jpg` | 5 |
| `genc-takim-bulut` | BULUT Genç Odası Takımı | Genç Odası Takımı | `BULUT TAKIM.jpg` | 5 |
| `genc-takim-eylul` | EYLÜL Genç Odası Takımı | Genç Odası Takımı | `EYLUL TAKIM.jpg` | 5 |
| `genc-takim-nefes` | NEFES Genç Odası Takımı | Genç Odası Takımı | `NEFES TAKIM.jpg` | 5 |
| `genc-takim-tuna` | TUNA Genç Odası Takımı | Genç Odası Takımı | `TUNA TAKIM.jpg` | 5 |
| `genc-takim-zeyd` | ZEYD Genç Odası Takımı | Genç Odası Takımı | `ZEYD TAKIM.jpg` | 5 |
| `genc-takim-ozlem` | ÖZLEM Genç Odası Takımı | Genç Odası Takımı | `OZLEM TAKIM.jpg` | 5 |
| `komodin-asli` | ASLI Komodin | Komodin | `komodin asli.jpg` | 1 |
| `komodin-atlas` | ATLAS Komodin | Komodin | `komodin atlas.jpg` | 1 |
| `komodin-bulut` | BULUT Komodin | Komodin | `komodin bulut.jpg` | 1 |
| `komodin-eylul` | EYLÜL Komodin | Komodin | `komodin eylul.jpg` | 1 |
| `komodin-nefes` | NEFES Komodin | Komodin | `komodin nefes.jpg` | 1 |
| `komodin-tuna` | TUNA Komodin | Komodin | `komodin tuna.jpg` | 1 |
| `komodin-zeyd` | ZEYD Komodin | Komodin | `komodin zeyd.jpg` | 1 |
| `komodin-ozlem` | ÖZLEM Komodin | Komodin | `komodin ozlem.jpg` | 1 |
| `sifonyer-asli` | ASLI Şifonyer | Şifonyer | `sifonyer asli.jpg` | 1 |
| `sifonyer-atlas` | ATLAS Şifonyer | Şifonyer | `sifonyer atlas.jpg` | 1 |
| `sifonyer-bulut` | BULUT Şifonyer | Şifonyer | `sifonyer bulut.jpg` | 1 |
| `sifonyer-eylul` | EYLÜL Şifonyer | Şifonyer | `sifonyer eylul.jpg` | 1 |
| `sifonyer-nefes` | NEFES Şifonyer | Şifonyer | `sifonyer nefes.jpg` | 1 |
| `sifonyer-tuna` | TUNA Şifonyer | Şifonyer | `sifonyer tuna.jpg` | 1 |
| `sifonyer-zeyd` | ZEYD Şifonyer | Şifonyer | `sifonyer zeyd.jpg` | 1 |
| `sifonyer-ozlem` | ÖZLEM Şifonyer | Şifonyer | `sifonyer ozlem.jpg` | 1 |
| `pc-asli` | ASLI Çalışma Masası | Çalışma Masası | `pc asli.jpg` | 1 |
| `pc-atlas` | ATLAS Çalışma Masası | Çalışma Masası | `pc atlas.jpg` | 1 |
| `pc-bulut` | BULUT Çalışma Masası | Çalışma Masası | `pc bulut.jpg` | 1 |
| `pc-eylul` | EYLÜL Çalışma Masası | Çalışma Masası | `pc eylul.jpg` | 1 |
| `pc-nefes` | NEFES Çalışma Masası | Çalışma Masası | `pc nefes.jpg` | 1 |
| `pc-tuna` | TUNA Çalışma Masası | Çalışma Masası | `pc tuna.jpg` | 1 |
| `pc-zeyd` | ZEYD Çalışma Masası | Çalışma Masası | `pc zeyd.jpg` | 1 |
| `pc-ozlem` | ÖZLEM Çalışma Masası | Çalışma Masası | `pc ozlem.jpg` | 1 |
| `dolap-asli` | ASLI Dolap | Dolap | `dolap asli.jpg` | 1 |
| `dolap-atlas` | ATLAS Dolap | Dolap | `dolap atlas.jpg` | 1 |
| `dolap-bulut` | BULUT Dolap | Dolap | `dolap bulut.jpg` | 1 |
| `dolap-eylul` | EYLÜL Dolap | Dolap | `dolap eylul.jpg` | 1 |
| `dolap-nefes` | NEFES Dolap | Dolap | `dolap nefes.jpg` | 1 |
| `dolap-tuna` | TUNA Dolap | Dolap | `dolap tuna.jpg` | 1 |
| `dolap-zeyd` | ZEYD Dolap | Dolap | `dolap zeyd.jpg` | 1 |
| `dolap-ozlem` | ÖZLEM Dolap | Dolap | `dolap ozlem.jpg` | 1 |
| `yemek-sandalye-asil` | ASİL Sandalye | Sandalyeler | `asil sandalye.jpg` | 1 |
| `yemek-sandalye-begonya` | BEGONYA Sandalye | Sandalyeler | `BEGONYA sandalye.jpg` | 1 |
| `yemek-sandalye-han` | HAN Sandalye | Sandalyeler | `han sandalye.jpg` | 1 |
| `yemek-sandalye-lumi` | LUMİ Sandalye | Sandalyeler | `LUMI sandalye.jpg` | 1 |
| `yemek-sandalye-milas` | MİLAS Sandalye | Sandalyeler | `MILAS sandalye.jpg` | 1 |
| `yemek-sandalye-naturel` | NATUREL Sandalye | Sandalyeler | `NATUREL SANDALYE.jpg` | 1 |
| `yemek-sandalye-neva` | NEVA Sandalye | Sandalyeler | `neva sandalye.jpg` | 1 |
| `yemek-sandalye-rana` | RANA Sandalye | Sandalyeler | `rana sandalye.jpg` | 1 |
| `yemek-sandalye-viona` | VİONA Sandalye | Sandalyeler | `viona sandalye.jpg` | 1 |
| `yemek-masasi-asil` | ASİL Yemek Masası | Yemek Masaları | `asil masa 1.jpg` | 3 |
| `yemek-masasi-begonya` | BEGONYA Yemek Masası | Yemek Masaları | `begonya masa 1.jpg` | 3 |
| `yemek-masasi-han` | HAN Yemek Masası | Yemek Masaları | `han masa 1.jpg` | 3 |
| `yemek-masasi-lumi` | LUMİ Yemek Masası | Yemek Masaları | `lumi masa 1.jpg` | 3 |
| `yemek-masasi-milas` | MİLAS Yemek Masası | Yemek Masaları | `milas masa 1.jpg` | 3 |
| `yemek-masasi-naturel` | NATUREL Yemek Masası | Yemek Masaları | `naturel masa 1.jpg` | 3 |
| `yemek-masasi-neva` | NEVA Yemek Masası | Yemek Masaları | `neva masa 1.jpg` | 3 |
| `yemek-masasi-rana` | RANA Yemek Masası | Yemek Masaları | `rana masa 1.jpg` | 3 |
| `yemek-masasi-viona` | VİONA Yemek Masası | Yemek Masaları | `viona masa 1.jpg` | 3 |
| `yemek-masasi-zenit` | ZENİT Yemek Masası | Yemek Masaları | `zenit masa 1.jpg` | 3 |

Youth-room set galleries are ordered: set hero, matching wardrobe, dresser, nightstand, desk. Dining-table galleries are ordered `masa 1`, `masa 2`, `masa 3`. Single-image products use the main image as gallery position 0.

### 14.3 Projects

| ID | Title | Year | Featured product IDs |
|---|---|---:|---|
| `proj-grand-hotel-istanbul` | Grand Lüks Otel İstanbul | 2025 | `pc-asli`, `sifonyer-asli` |
| `proj-villa-ankara` | Villa Özel Konut Projesi | 2026 | `dolap-asli`, `sifonyer-atlas` |
| `proj-restoran-izmir` | Prestige Gurme Restoran | 2025 | `pc-nefes`, `dolap-nefes` |

Current Turkish detail data:

- `proj-grand-hotel-istanbul`: category `Otel Projeleri`; location `İstanbul, Türkiye`; scope `120 Özel Üretim Sandalye, 35 Süit Koltuk Takımı, 4 Lobi Barı`; client `Prestige Hospitality Grubu`; architect `Studio Mimarlık & Tasarım`; description `ŞEHZADE, otelin restoranı ve lobi salonu için özel yatak odası ve oturma grubu mobilyaları üretti.`
- `proj-villa-ankara`: category `Konut Projeleri`; location `Ankara, Türkiye`; scope `Komple Konut Özel Mobilya Paketi (Yatak Odası, Salon, Yemek Odası)`; client `Özel Müşteri`; architect `Anadolu Mimarlık Atölyesi`; description `Masif meşe yatak odası takımı, çalışma masası ve dolap içeren kişiye özel konut mobilyası paketi.`
- `proj-restoran-izmir`: category `Restoran Projeleri`; location `İzmir, Türkiye`; scope `80 Meşe Sandalye, 20 Ceviz Masa, Özel Bar Alanı`; client `Prestige Gastronomi`; architect `Ege Mimarlık Ofisi`; description `Masif ceviz ve meşe deriden üretilen eksiksiz mobilya takımı.`

All six current project gallery URLs are external Unsplash URLs and must be replaced with owner-approved assets in R2 or explicitly approved as remote assets.

### 14.4 Stores

| ID | Name / type | Location and address | Phone / mobile | Coordinates |
|---|---|---|---|---|
| `store-ankara-ayasofya` | Kelebek Ayaşyolu / domestic | Ankara, Etimesgut — Ayaşyolu Mah. Atatürk Blv. No: 42, Etimesgut / Ankara | +90 312 235 44 88 / +90 532 123 45 01 | 39.9585, 32.6824 |
| `store-istanbul-avcilar` | Şehzade Avcılar / domestic | İstanbul, Avcılar — Merkez Mah. Cumhuriyet Cad. No: 78, Avcılar / İstanbul | +90 212 590 33 22 / +90 533 456 78 90 | 41.0268, 28.7219 |
| `store-istanbul-kadikoy` | Şehzade Kadıköy / domestic | İstanbul, Kadıköy — Caferağa Mah. Bahariye Cad. No: 15, Kadıköy / İstanbul | +90 216 345 67 89 / +90 534 567 89 01 | 40.9894, 29.0275 |
| `store-izmir-balçova` | Şehzade Balçova / domestic | İzmir, Balçova — Onur Mah. Çetin Emeç Blv. No: 23, Balçova / İzmir | +90 232 478 90 12 / +90 535 678 90 12 | 38.4009, 27.0615 |
| `store-antalya-konyaalti` | Şehzade Konyaaltı / domestic | Antalya, Konyaaltı — Hurma Mah. Lara Cad. No: 67, Konyaaltı / Antalya | +90 242 258 36 47 / +90 536 789 01 23 | 36.8969, 30.6307 |
| `store-bursa-nilufer` | Şehzade Nilüfer / domestic | Bursa, Nilüfer — Fethiye Mah. Bursa Cad. No: 31, Nilüfer / Bursa | +90 224 245 67 89 / +90 537 890 12 34 | 40.2167, 28.9503 |
| `store-outlet-istanbul-esenyurt` | Şehzade Outlet Esenyurt / outlet | İstanbul, Esenyurt — Esenkent Mah.Outlet Cad. No: 5, Esenyurt / İstanbul | +90 212 688 77 66 / +90 538 901 23 45 | 41.0523, 28.6482 |
| `store-outlet-izmir-alsancak` | Şehzade Outlet Alsancak / outlet | İzmir, Alsancak — Kordon Mah. Atatürk Cad. No: 89, Alsancak / İzmir | +90 232 462 88 99 / +90 539 012 34 56 | 38.4387, 27.1505 |
| `store-intl-baku` | Şehzade Baku / international | Bakü, Sabail — Nizami Küç. 28, Sabail, Bakü / Azerbaycan | +994 12 498 76 54 / +994 50 321 45 67 | 40.3791, 49.8489 |
| `store-intl-bukarest` | Şehzade Bükreş / international | Bükreş, Sector 1 — Calea Victoriei Nr. 45, Sector 1, Bükreş / Romanya | +40 21 305 67 89 / +40 722 123 456 | 44.4478, 26.0753 |
| `store-intl-tashkent` | Şehzade Taşkent / international | Taşkent, Yunusabad — Yunusobod tumani, Amir Temur shoh ko'chasi 107, Taşkent / Özbekistan | +998 71 238 45 67 / +998 90 123 45 67 | 41.3263, 69.2404 |
| `store-intl-doha` | Şehzade Doha / international | Doha, West Bay — West Bay, Al Dafna St. Building 54, Doha / Katar | +974 4455 6677 / +974 3312 4455 | 25.3219, 51.5316 |

Exact addresses, phones, and coordinates must be migrated from `stores.js` only after owner verification; the audit identifies likely placeholder/business-content concerns.

## 15. Known Data Integrity & i18n Issues to Fix

This section is an approved exception to strict bug-for-bug parity. The doc-to-code agent must resolve every defect below before seeding the new D1 layer and must add an automated validator so it cannot recur.

### 15.1 Product translation coverage

- `yemek-masasi-zenit` has no `i18n.en` object and no `i18n.ar` object.
- All other 58 products have English and Arabic translation objects.
- All 58 existing Arabic product translation objects omit `dimensions`, therefore `dimensions.width`, `dimensions.height`, and `dimensions.depth` are also absent. The affected set is every product in section 14.2 except `yemek-masasi-zenit`, which lacks the entire Arabic object.
- The exact 58 IDs missing Arabic dimensions are: `genc-takim-asli`, `genc-takim-atlas`, `genc-takim-bulut`, `genc-takim-eylul`, `genc-takim-nefes`, `genc-takim-tuna`, `genc-takim-zeyd`, `genc-takim-ozlem`, `komodin-asli`, `komodin-atlas`, `komodin-bulut`, `komodin-eylul`, `komodin-nefes`, `komodin-tuna`, `komodin-zeyd`, `komodin-ozlem`, `sifonyer-asli`, `sifonyer-atlas`, `sifonyer-bulut`, `sifonyer-eylul`, `sifonyer-nefes`, `sifonyer-tuna`, `sifonyer-zeyd`, `sifonyer-ozlem`, `pc-asli`, `pc-atlas`, `pc-bulut`, `pc-eylul`, `pc-nefes`, `pc-tuna`, `pc-zeyd`, `pc-ozlem`, `dolap-asli`, `dolap-atlas`, `dolap-bulut`, `dolap-eylul`, `dolap-nefes`, `dolap-tuna`, `dolap-zeyd`, `dolap-ozlem`, `yemek-sandalye-asil`, `yemek-sandalye-begonya`, `yemek-sandalye-han`, `yemek-sandalye-lumi`, `yemek-sandalye-milas`, `yemek-sandalye-naturel`, `yemek-sandalye-neva`, `yemek-sandalye-rana`, `yemek-sandalye-viona`, `yemek-masasi-asil`, `yemek-masasi-begonya`, `yemek-masasi-han`, `yemek-masasi-lumi`, `yemek-masasi-milas`, `yemek-masasi-naturel`, `yemek-masasi-neva`, `yemek-masasi-rana`, and `yemek-masasi-viona`.
- `leadTime` is outside product translations. All 59 products therefore expose Turkish `24 Saat` even when English or Arabic is selected.
- `weight`, `specs`, and `fabrics` have no localized representation. They are not currently rendered, but the new schema must not make them displayable until translations exist.

### 15.2 Project translation corruption

- `proj-grand-hotel-istanbul.i18n.en` and `.ar` contain copied ZENİT dining-table product text, materials, and dimensions rather than project translations.
- `proj-villa-ankara` and `proj-restoran-izmir` have no translation objects.
- Project rendering currently ignores project `i18n` altogether. The rebuild must create complete Turkish, English, and Arabic project rows or explicitly mark untranslated projects unavailable in those locales.

### 15.3 Locale key parity (`localeMissing`)

The parsed Turkish and English dictionaries each have 241 leaf keys. Arabic has 228. The union comparison found these exact gaps.

Present in Arabic but missing from both Turkish and English:

- `products.bestseller`
- `products.detail`
- `products.new`
- `products.noResults`
- `products.order`
- `products.ready`
- `products.sidebar.all`
- `products.sidebar.bedroom`
- `products.sidebar.dining`
- `products.sidebar.single`
- `products.sidebar.youth`

Present in Turkish/English but missing from Arabic:

- `products.mobile.all`
- `products.mobile.categories.bedroom`
- `products.mobile.categories.cabinet`
- `products.mobile.categories.chairs`
- `products.mobile.categories.desk`
- `products.mobile.categories.dining`
- `products.mobile.categories.diningSets`
- `products.mobile.categories.diningTables`
- `products.mobile.categories.dresser`
- `products.mobile.categories.nightstand`
- `products.mobile.categories.single`
- `products.mobile.categories.youth`
- `products.mobile.categories.youthSet`
- `products.mobile.drawer.about`
- `products.mobile.drawer.allSuffix`
- `products.mobile.drawer.catalog`
- `products.mobile.drawer.categoriesLabel`
- `products.mobile.drawer.contact`
- `products.mobile.drawer.installation`
- `products.mobile.drawer.projects`
- `products.mobile.drawer.searchPlaceholder`
- `products.mobile.drawer.storeFinder`
- `products.mobile.header`
- `products.mobile.toggle`

The Arabic source contains two `products.mobile` properties; JSON parsing retains the later one and discards the earlier category/drawer object. Replace duplicate object keys and enforce duplicate-key detection before JSON parsing.

### 15.4 Locale type parity (`mismatchedTypes`)

- No cross-locale leaf value-type mismatches were detected in the parsed dictionaries. `mismatchedTypes` is empty.
- CI must still enforce type parity so a future string/array/object mismatch fails the build.

### 15.5 Referential integrity and required fields

- Duplicate product IDs: none detected.
- Products missing any required top-level field: none detected.
- Invalid `PROJECTS.featuredProducts` references: none detected. All six references resolve to existing product IDs.
- Missing product asset references (`absentAssets`): none detected. All 79 unique product paths exist on disk.
- `images/urunler/hero dis.jpg` and `images/urunler/hero ic.jpg` are not listed in product data (`unlistedInProductData`) because they are home-hero assets. They are referenced by `index.html` and are not global orphans.
- Globally unreferenced files under `images/urunler`: none detected.

The validator must report these categories even when the result is empty, so a clean result remains explicit.

### 15.6 Data consistency rules for the rebuild

- Exactly one default locale and exactly one main image per product.
- Every active product/project/store must have all three translation rows unless an explicit availability rule says otherwise.
- Translation dictionaries must have identical flattened key sets and leaf types.
- All product/project media associations must resolve to a verified R2/Images asset.
- All project-product, product-category, product-material, store-province, and translation foreign keys must resolve.
- IDs must be unique, lowercase ASCII slugs and immutable once published.
- Gallery and featured-product positions must be unique and contiguous from zero.
- Every public phone must have a validated E.164 value and a separate display value.
- Every external URL must be allowlisted and health-checked; owner-controlled assets should be migrated to R2.

## 16. Verification and acceptance plan

### 16.1 Automated checks

- TypeScript strict mode and production build.
- ESLint and formatting checks.
- D1 migration apply on a clean database and upgrade from the previous migration.
- Deterministic seed and row-count assertions: 59 products, 3 projects, 12 stores, 81 provinces, expected categories, and expected associations.
- Exact locale key/type parity and duplicate-key rejection.
- Foreign-key, unique-ID, required-field, media-existence, checksum, gallery-order, and E.164 checks.
- Unit tests for category descendants, related products, search, diacritic normalization, WhatsApp text/URL, and unknown IDs.
- Component tests for product card, gallery, language direction, store result, empty state, and dialogs.
- Route tests for legacy redirects and category-query preservation.

### 16.2 Required browser verification

Because this investigation had no connected browser, every item below is mandatory before visual parity can be accepted:

- header transparency, scroll transition, logo inversion, and sticky behavior;
- desktop mega-menu hover/focus opening, viewport fit, column alignment, and overlap at 769–1,200 px;
- mobile drawer and bottom-bar layout, safe-area padding, and Projects-hidden behavior;
- all dialogs on all routes, including backdrop close, close button, Escape, focus trap, focus return, and background scroll lock;
- hero slider pointer, touch, keyboard, RTL, resize, and reduced-motion behavior;
- product filters, parent expansion, mobile drawer close rules, empty categories, gallery, related items, and 404;
- Turkish, English, and Arabic first render, switching, persistence, hard refresh, dynamic content, and RTL mirroring;
- search matching and navigation in every locale;
- WhatsApp popup/redirect and copy behavior on desktop/mobile browsers;
- catalog download and installation video playback;
- store combobox mouse, keyboard, mobile, diacritic search, no-result, multiple-store city behavior, WhatsApp, and Maps links;
- responsive screenshots at representative mobile, tablet, laptop, and wide-desktop widths;
- accessibility audit and keyboard-only completion of every flow.

### 16.3 Definition of done for the later rebuild

The rebuild is complete only when:

- approved parity behavior and visual baselines pass;
- section 15 data defects are fixed and validators pass;
- D1 preview and production migrations are versioned and reproducible;
- all approved media is served from Cloudflare, not the Git deployment bundle;
- production and preview bindings are isolated;
- CI/CD configuration is committed where possible and dashboard settings are documented;
- the new Worker auto-deploys from the owner-confirmed branch;
- legacy routes work;
- production cutover and rollback are tested;
- unresolved audit items have explicit owner decisions rather than implicit fixes.
