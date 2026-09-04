# ŞEHZADE Codebase Audit and Misuse Register

Status: findings and decisions only; no corrective action taken  
Snapshot date: 2026-08-14  
Scope: current working tree, visible Git history, static data/asset validation, and current official Cloudflare architecture guidance

## 1. How to read this audit

This file is deliberately separate from the rebuild specification. It records defects, misuses, risks, content questions, and missing external information. The owner should decide which items a later implementation agent is authorized to fix.

Evidence labels:

- **Static-confirmed**: directly established from source, Git, parsed data, or files.
- **Requires runtime verification**: the source strongly indicates the behavior, but it was not exercised in a browser. No browser session was connected during this investigation.
- **Requires external configuration**: the repository cannot answer the question.

No application, data, media, Cloudflare resource, deployment setting, or CI/CD setting was changed. Only the two Markdown handoff files in `docs/` were created.

## 2. Blocking gaps

### BLOCK-01 — Existing Cloudflare CI/CD is not reproducible

Severity: blocker  
Evidence: **static-confirmed and requires external configuration**

No `wrangler.toml`, `wrangler.jsonc`, `package.json`, lockfile, `.github/workflows`, Pages configuration, or other build/deploy pipeline exists in the current repository or visible Git history. `_headers` is the sole Cloudflare-like hosting artifact. Git is configured with origin `https://github.com/leyssehzade/-ehzade.git`; both `main` and `master` exist, and the current checkout tracks `master`. Nothing in source establishes which branch Cloudflare deploys.

The task “auto-deploy the new app too” cannot be completed safely from repository evidence. The following owner-supplied values are required before any CI/CD implementation or retargeting:

1. exact current Cloudflare Pages or Workers project name;
2. whether the current production is a Pages project, a Worker, or another Cloudflare product;
3. exact Cloudflare account and zone to use;
4. exact production branch;
5. preview-branch policy and branch include/exclude rules;
6. current repository root directory configured in Cloudflare;
7. current install command, build command, deploy command, and output directory;
8. current Node.js version and package-manager setting;
9. every current environment variable and secret name, separated by preview and production—values should be supplied through the approved secret channel, not pasted into Git;
10. current custom domains/routes and which deployment owns them;
11. current build hooks, deploy hooks, access policy, and notifications;
12. whether the desired new pipeline is Cloudflare Workers Builds Git integration or a checked-in GitHub Actions workflow;
13. approved names for the new Worker, D1 databases, R2 buckets, bindings, and media hostname;
14. rollback window and whether the old Pages project must remain live after cutover.

Do not guess any of these values. Until they are supplied, a later agent may scaffold reproducible config with placeholders and deploy only to a new, explicitly approved preview project; it must not retarget the production domain.

### BLOCK-02 — Runtime and visual acceptance has not been performed

Severity: release blocker, not a documentation blocker  
Evidence: **requires runtime verification**

The in-app browser reported no available browser session. Static source inspection and bounded syntax/data checks continued, but no click, keyboard, viewport, screenshot, console, network, accessibility-tree, popup, download, video, or live Cloudflare behavior was observed.

The rebuild must not claim behavioral or visual parity until the runtime matrix in [REBUILD_SPEC.md](./REBUILD_SPEC.md#162-required-browser-verification) is completed. This affects every JS-driven interaction, especially menus, dialogs, the hero slider, responsive drawers, language/RTL switching, WhatsApp, catalog download, installation video, product gallery/filtering, and store combobox.

### BLOCK-03 — Working tree differs substantially from the deployed Git revision

Severity: release-input blocker  
Evidence: **static-confirmed**

The documentation reflects the working tree because it contains the newest localization and UI work. At audit time the following tracked files were modified: `app.js`, `index.html`, `magaza-bul.html`, `partials/footer.html`, `partials/header.html`, `product.html`, `products.html`, `server.js`, and `styles.css`. `js/i18n.js` and all three locale files were untracked. The current commit is `a3f09f5` on `master`.

The owner must confirm whether the working tree or `origin/master` represents intended production behavior before the rebuild seed is frozen. Uncommitted data cannot be assumed to be present in the currently deployed site.

## 3. Severity guide

| Level | Meaning |
|---|---|
| Blocker | Required input or validation is missing; production work cannot safely finish |
| High | Likely broken user flow, data corruption, deployment/security risk, or major rebuild concern |
| Medium | Maintainability, accessibility, SEO, performance, or partial behavior problem |
| Low | Dead code, inconsistency, cleanup, or polish issue |

## 4. Data and content findings

### DATA-01 — Product and project translation data is incomplete/corrupt

Severity: high  
Evidence: **static-confirmed**

- `yemek-masasi-zenit` has neither English nor Arabic product translation data.
- The other 58 Arabic product translations omit all dimension translations.
- All 59 `leadTime` values are Turkish-only `24 Saat`.
- `proj-grand-hotel-istanbul.i18n` contains copied ZENİT dining-table translations, not project content.
- `proj-villa-ankara` and `proj-restoran-izmir` have no translations.

The exact required corrections and validation rules are in rebuild section 15.

### DATA-02 — Locale dictionaries do not have key parity

Severity: high  
Evidence: **static-confirmed**

Turkish and English each parse to 241 leaf keys; Arabic parses to 228. Eleven `products.*` keys exist only in Arabic, and 25 `products.mobile.*` keys exist only in Turkish/English. Arabic declares `products.mobile` twice, so the later property overwrites the earlier object during JSON parsing.

No parsed cross-locale leaf type mismatches were found, but there is no automated check to prevent them. The exact missing-key lists are in rebuild section 15.3.

### DATA-03 — Localization is only partially applied to dynamic content

Severity: high  
Evidence: **static-confirmed code path; visible result requires runtime verification**

- Main product-list cards select Arabic product data but do not select English product data.
- Modal product cards are always Turkish.
- Search indexes and renders Turkish product fields only.
- Project cards/details are always Turkish and ignore project `i18n`.
- WhatsApp message/title is always Turkish.
- Store result/no-result/region labels and actions are hard-coded Turkish despite matching locale keys existing.
- Product detail supports English/Arabic title/content, but Arabic dimensions fall back to Turkish.
- Related-product cards on an English product page fall back to Turkish because `productCardHtml` handles only Arabic explicitly.
- Product page sets a product-specific `document.title`, then calls the DOM translator; because `<title>` has `data-i18n="product.title"`, the generic page title can overwrite it.

### DATA-04 — Several product fields are unused and may be stale or fictional

Severity: medium  
Evidence: **static-confirmed**

`rating`, `reviewsCount`, `inStock`, `fabrics`, `weight`, and `specs` have zero references after the data block. Ratings range from 4.7–4.9, reviews from 8–35, all stock flags are true, and all fabric arrays are empty. These fields should not automatically appear in the rebuild. The owner must decide whether they are verified business data or abandoned scaffolding.

### DATA-05 — Category navigation advertises empty product families

Severity: medium  
Evidence: **static-confirmed result sets; user-visible behavior requires runtime verification**

The UI offers `Yatak Odası`, `Yemek Odası Takımları`, and `Tekli Ürünler`, but no product uses those leaf categories. Some bedroom mega-menu links all point to the same empty `Yatak Odası` filter. Parent `Yemek Odası` and `Genç Odası` work only because JavaScript hard-codes descendant arrays.

Owner decision needed: seed missing products, remove/disable empty links, or preserve empty states.

### DATA-06 — Store selection hides valid matches

Severity: high  
Evidence: **static-confirmed algorithm; rendered result requires runtime verification**

`findStoreByProvince` filters all matches and then renders only `matchingStores[0]`. İstanbul has three records and İzmir has two, so users cannot see the later records through the store finder.

Owner decision needed: show all stores, require a district step, rank by coordinates, or preserve first-only parity.

### DATA-07 — Store and project content appears placeholder-like and needs business verification

Severity: high content risk  
Evidence: **static-confirmed content; truthfulness requires owner verification**

- The Ankara store is named `Kelebek Ayaşyolu`, which does not match the ŞEHZADE brand.
- Store phone numbers follow conspicuously sequential placeholder patterns.
- Project names, clients, architects, scopes, and external Unsplash imagery read as illustrative portfolio data.
- Footer claims FSC certification and ISO 9001 approval.
- About and metadata claim product types and international hospitality work not represented by the populated catalog.

Do not publish these as verified facts in a rebuilt production app until the owner confirms each record/claim.

### DATA-08 — Product readiness has two sources of truth

Severity: medium  
Evidence: **static-confirmed**

All records say `leadTime: "24 Saat"`, while cards hard-code `1 Günde Hazır`. The values agree today but can drift. Normalize to `lead_time_hours = 24` with localized presentation strings.

### DATA-09 — Main image is duplicated in gallery data

Severity: low  
Evidence: **static-confirmed**

Every `image` path is also gallery position 0. The normalized schema should derive main image from the ordered association rather than maintain two references.

### DATA-10 — Related-product ranking is insertion-order biased

Severity: medium  
Evidence: **static-confirmed algorithm; visible recommendations require runtime verification**

Related products are the first four records matching exact category or first material. There is no explicit score, manual curation, inventory check, or rotation. Earlier products dominate results.

Owner decision needed: preserve exact ordering or approve a deterministic relevance/curation rule.

## 5. Media and performance findings

### MEDIA-01 — Large catalog media is committed into Git and deployment output

Severity: high  
Evidence: **static-confirmed**

The repository contains 83 raster images totaling 57,400,688 bytes and a 10,061,871-byte MP4. Of the 81 JPEGs, 40 are 2,000×2,000, 39 are 2,160×2,161, and the two hero images are 2,730×1,536. The heaviest individual image is about 2.53 MB.

There is no generated responsive size set, transformation pipeline, content-addressed naming, or repository size strategy. Migration to R2 plus Cloudflare Images is approved and specified in the rebuild document.

### MEDIA-02 — Hero eagerly loads two multi-megabyte originals

Severity: high  
Evidence: **static-confirmed markup; transfer/performance impact requires runtime measurement**

The before/after component marks both hero images `loading="eager"`. Together they are approximately 5.0 MB before protocol/compression effects. No `srcset`, `sizes`, AVIF/WebP derivative, or device-aware width is used.

### MEDIA-03 — “Immutable” cache headers conflict with mutable filenames

Severity: high  
Evidence: **static-confirmed**

`_headers` assigns one-year `immutable` caching to `/images/*` and `/videos/*`, but Git history shows existing image filenames were modified in place. A returning browser/CDN may retain stale content for a year. Content-versioned R2 keys are required before using immutable caching.

### MEDIA-04 — Project images and catalog are uncontrolled external dependencies

Severity: medium  
Evidence: **static-confirmed; availability/CORS behavior requires runtime verification**

Projects use six Unsplash URLs. The catalog uses a Google Drive `uc?export=download` URL. There is no owner-controlled fallback, health check, rights record, or error state. Project assets and the supplied catalog source should move to R2 after content rights are confirmed.

### MEDIA-05 — Google Fonts requests an unusually broad family/weight set

Severity: medium  
Evidence: **static-confirmed; actual font transfer requires runtime measurement**

Every page requests Inter, Playfair Display, Tajawal, Cairo, and Amiri with multiple weights. Self-hosting only used subsets or using Cloudflare-cached assets should be evaluated after visual/font-license review.

### MEDIA-06 — Modal content is eagerly generated even when dormant

Severity: medium  
Evidence: **static-confirmed DOM-generation path; runtime cost requires profiling**

`initApp()` renders all 59 modal product cards and all projects on pages that contain the hidden modal, even though the current UI has no call site for `openProductsModal`. This creates unnecessary DOM work and repeats lazy image elements.

## 6. Interaction and functional findings

Every visible consequence in this section is **requires runtime verification**; the causal code path is static-confirmed.

### UX-01 — Before/after slider can throw on first interaction

Severity: high

The hero supplies no `data-hint-text`, so the component creates no `.ba-hint`. `hideHint()` unconditionally calls `hintEl.classList.add(...)` on pointer or keyboard interaction. `hintEl` is therefore null and the first drag/key action is expected to throw before position update.

### UX-02 — Shared header actions are incomplete on the store page

Severity: high

`magaza-bul.html` loads the shared header and `app.js`, but unlike the other pages it does not include search, project, installation, product, or WhatsApp dialog markup. The shared Search, Projects, and Installation buttons therefore target absent elements; the direct catalog handler is the exception.

### UX-03 — Store page has duplicate ID and malformed drawer nesting

Severity: high

`magaza-bul.html` declares `id="mobileDrawerBackdrop"` twice consecutively, with the first opening tag not closed before the second starts. `getElementById` and selectors become ambiguous; layout, close, and backdrop behavior need direct verification.

### UX-04 — Store combobox clears neither stale results nor all invalid state

Severity: medium

Typing after selecting a store does not call `clearResult`, so an old result can remain visible while the input contains another partial query. Outside-click invalidation clears the input but not the old store card.

### UX-05 — Store combobox null guard is ordered incorrectly

Severity: medium

`setupCombobox()` executes `combobox.querySelector(...)` before checking whether `combobox`, input, and listbox exist. Any markup-loading failure throws instead of degrading gracefully.

### UX-06 — Product quick view and product modal appear dormant

Severity: medium

`openQuickView` and `openProductsModal` are exported globally, and corresponding modal markup is present, but no current HTML/card handler calls them. Product cards and the header navigate to the separate product pages. The old `site_specification.md` claims card clicks open quick view, so it is not an accurate current specification.

Owner decision needed: omit dormant experiences in the rebuild or restore them intentionally.

### UX-07 — Catalog form is bypassed and discards entered data

Severity: high trust/privacy concern

`openCatalogModal()` directly triggers the download rather than opening the form. If the form is opened by another means, submission prevents default, ignores both required values, opens the file, and closes the modal. It neither sends nor stores name/email. Do not implement lead collection without an explicit data, consent, privacy, retention, and security decision.

### UX-08 — WhatsApp flow launches twice and may be popup-blocked

Severity: medium

Selecting “Sipariş Ver” both calls `window.open` immediately and opens a dialog containing another direct-launch link. The user may receive a popup plus a modal, or browser popup policy may suppress one. External windows are opened without an explicit `noopener` feature in `window.open`.

### UX-09 — Mobile Projects tab is rendered and then hidden by JavaScript

Severity: low

The tab exists in each page and is hidden after `app.js` loads when `SHOW_PROJECTS_TAB = false`. This can flash, waste space, or differ if JavaScript fails. The rebuild should render the approved navigation state directly.

### UX-10 — Header logo and active-navigation state are inconsistent

Severity: medium

The shared logo uses `href="#"`; the home page reinforces that value after includes. It does not reliably navigate home from inner pages. “Anasayfa” carries the `active` class on every page, including products and store finder.

### UX-11 — Malformed WhatsApp SVG closing tags exist on three pages

Severity: medium

`index.html`, `products.html`, and `product.html` close a normal `<path>` with `</a:path>`. Browser error recovery may still draw the icon, but the markup is invalid and must be checked visually.

### UX-12 — Category drawer `aria-expanded` is never updated

Severity: medium accessibility issue

The product mobile category toggle starts with `aria-expanded="false"`, but open/close functions only change classes, overlay, and body overflow.

## 7. Accessibility findings

### A11Y-01 — Dialogs do not implement dialog semantics or focus management

Severity: high  
Evidence: **static-confirmed markup; keyboard impact requires runtime verification**

Modal containers lack `role="dialog"`, `aria-modal`, labelled-title associations, focus trap, initial focus policy, focus return, and Escape handling. Backdrop click and close buttons are the only close paths in source. Background scroll is not consistently locked for dialogs.

Use shadcn/Radix dialog behavior in the rebuild and verify it rather than reproducing the current modal mechanics.

### A11Y-02 — Mega menu is hover-driven

Severity: high  
Evidence: **static-confirmed CSS; keyboard/touch behavior requires runtime verification**

The desktop mega menu opens on `.nav-item:hover`; no focus-within or trigger-expanded state is present. Keyboard and hybrid/touch access is unproven.

### A11Y-03 — Clickable cards are non-semantic `div` elements

Severity: high  
Evidence: **static-confirmed**

Product, project, search-result, and featured-product navigation uses `div onclick`. These controls are not naturally focusable, do not expose link semantics, and do not support standard new-tab behavior.

### A11Y-04 — Dynamic notifications/results lack live-region semantics

Severity: medium  
Evidence: **static-confirmed markup; assistive result requires runtime verification**

Toast container, search results, product count, store result, and no-result messages do not establish appropriate `aria-live` behavior. The before/after hint uses `role=status` only if a hint is supplied; the home hero supplies none.

### A11Y-05 — Visual focus styles are not deliberately defined

Severity: medium  
Evidence: **static-confirmed CSS; actual focus rendering requires runtime verification**

Global buttons set `outline: none`. There is no comprehensive `:focus-visible` replacement. Some input focus styles exist, but interactive controls are inconsistent.

### A11Y-06 — Autofocus and modal lifecycle are unmanaged

Severity: medium  
Evidence: **static-confirmed markup; mobile effect requires runtime verification**

Search inputs carry static `autofocus` even while their dialogs are hidden, and opening search separately calls `.focus()`. This may produce inconsistent initial focus or mobile keyboard behavior.

## 8. Security and privacy findings

### SEC-01 — Extensive string-built `innerHTML` will become unsafe with database content

Severity: high for the rebuild  
Evidence: **static-confirmed**

Products and projects are interpolated into HTML strings, inline attributes, URLs, and event handlers without escaping. Current values are trusted source literals, so no direct exploit was established. Moving content to D1 while preserving this renderer would turn compromised/editor-controlled data into an XSS path. React must render text/attributes normally; do not use `dangerouslySetInnerHTML` for catalog entities.

### SEC-02 — No meaningful browser security headers

Severity: high  
Evidence: **static-confirmed**

`_headers` defines only cache behavior. There is no Content Security Policy, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, clickjacking policy, or HSTS declaration in this repository. Hundreds of inline style/handler occurrences and external dependencies would make a strict CSP difficult without the rebuild.

### SEC-03 — External-window links are inconsistent about opener protection

Severity: medium  
Evidence: **static-confirmed markup; browser opener state requires runtime verification**

Store WhatsApp/Maps links use `rel="noopener"`, but footer/mobile WhatsApp and dialog direct-launch links do not consistently include it. `window.open` does not request `noopener`.

### SEC-04 — Development Node server path containment uses an unsafe prefix test

Severity: medium  
Evidence: **static-confirmed**

`server.js` normalizes a requested path and then checks `filePath.startsWith(PUBLIC_DIR)`. A sibling whose name begins with the same directory prefix can satisfy that string test. A safe containment check must use resolved paths plus a separator/relative-path test. This server should remain development-only and should not be part of the Worker deployment.

### SEC-05 — PowerShell test server exposes the LAN and lacks traversal protection

Severity: high for local use  
Evidence: **static-confirmed**

`start_server.ps1` listens on `http://*:<port>/`, constructs paths from URL text containing `..`, and does not verify containment within the repository. It also lacks MIME types for current WebP/JSON/MP4 files. Do not run it on an untrusted network.

### SEC-06 — Static server sends wildcard CORS and disables caching for all files

Severity: low/medium  
Evidence: **static-confirmed**

`server.js` returns `Access-Control-Allow-Origin: *` and `Cache-Control: no-cache` for every successful file. This is unnecessary for same-origin static assets and does not match deployed `_headers` behavior.

### SEC-07 — Repository-root publishing may expose internal/scratch artifacts

Severity: medium  
Evidence: **static-confirmed files; deployed accessibility requires external/runtime verification**

Because no build output directory is declared, a root-based static deployment can expose `site_specification.md`, `catalog_text.txt`, `_layout_test.html`, `start_server.ps1`, `server.js`, `.agents/AGENTS.md`, and the file named `0`. These do not contain a detected secret, but they are not production site content and expand the public surface.

### SEC-08 — Catalog lead form has no privacy contract

Severity: high if ever implemented  
Evidence: **static-confirmed current non-persistence**

Name/email inputs have no privacy notice, purpose, consent, controller information, retention period, security model, or deletion process. They are currently ignored. Do not connect them to D1 or another service until those requirements are explicitly supplied.

## 9. SEO and metadata findings

### SEO-01 — Product details are client-rendered behind a query parameter

Severity: high  
Evidence: **static-confirmed architecture; crawler outcome requires runtime/external verification**

Every product shares `product.html?id=...`; content and title are generated client-side, the HTTP page itself is generic, and an unknown ID still receives the static page response. The Next rebuild should server-render a unique route and return 404 for unknown products.

### SEO-02 — Metadata translation dictionaries are mostly unused

Severity: medium  
Evidence: **static-confirmed**

Locale files define translated home/products/product/store metadata, but the i18n engine only updates elements explicitly carrying data attributes. Most page title/meta description/keywords elements are not wired to those keys. Product title is wired in a way that can overwrite the dynamic title.

### SEO-03 — No canonical, Open Graph, Twitter, structured data, sitemap, or robots policy

Severity: medium  
Evidence: **static-confirmed repository absence**

No canonical URL, social preview metadata, Product/Organization/LocalBusiness JSON-LD, sitemap, or robots file exists. These are audit recommendations, not approved silent fixes; the owner should approve the public URL and truthful business claims first.

### SEO-04 — Metadata copy does not match the populated catalog

Severity: medium content risk  
Evidence: **static-confirmed**

Descriptions advertise bouclé armchairs, bar stools, outdoor designs, walnut products, and broad hotel/restaurant work, while the populated catalog is youth-room components, dining chairs, and dining tables. Verify marketing claims before generating structured data.

## 10. Architecture and maintainability findings

### ARCH-01 — Data, UI templates, state, and browser effects share one 160 KB file

Severity: high  
Evidence: **static-confirmed**

`app.js` is 160,025 bytes and approximately 5,140 lines. It holds all product/project seed data plus HTML templates, state, global functions, routing, localization branches, modal behavior, search, recommendations, and side effects. This is the primary reason the rebuild should be domain/component/data driven instead of translated function-by-function.

### ARCH-02 — Shared markup remains heavily duplicated

Severity: high  
Evidence: **static-confirmed**

Header/footer were extracted to fetched partials, but dialog suites, mobile drawer, bottom navigation, and repeated scripts are copied across three main pages. There are hundreds of inline `style`/`onclick` occurrences. Drift is already visible between the store page and the other pages.

### ARCH-03 — Runtime HTML includes create ordering and failure complexity

Severity: medium  
Evidence: **static-confirmed design; FOUC/failure appearance requires runtime verification**

Header/footer are fetched after HTML parsing; another script waits for a custom event and then dynamically appends `app.js`; i18n also waits for the same event. Failed includes clear placeholders but the rest of the app can continue partially initialized. Next layouts should render shared UI directly.

### ARCH-04 — Global functions and inline handlers prevent modular boundaries

Severity: medium  
Evidence: **static-confirmed**

Behavior relies on classic-script globals such as `openProjectsModal`, `triggerCatalogDownload`, and `toggleMobileMenu`. This blocks strict module encapsulation and contributes to CSP/accessibility problems.

### ARCH-05 — No dependency manifest, lockfile, typing, linting, or real tests

Severity: high  
Evidence: **static-confirmed repository absence**

There is no package manifest, automated test runner, type checker, linter, formatter config, CI check, or browser suite. `_layout_test.html` is a manual scratch page, not a maintained test.

### ARCH-06 — Dead styles and state contradict current product rules

Severity: low  
Evidence: **static-confirmed**

CSS still defines `.product-fav-btn`, `.product-price`, `.product-original-price`, and theme-related attributes even though price, favorites, and dark-mode behavior are absent. `data-theme="light"` is present on pages but has no functional theme switch.

### ARCH-07 — Current specification file is outdated and encoding-corrupt

Severity: medium  
Evidence: **static-confirmed**

`site_specification.md` describes YATEX, a navy/gold theme, a different phone number, different categories, quick-view card behavior, and other rules that no longer match the working tree. Its text displays mojibake in the current shell. It must not be used as the rebuild source of truth; the new rebuild spec supersedes it.

### ARCH-08 — Branch topology is ambiguous

Severity: high deployment risk  
Evidence: **static-confirmed**

Both `main` and `master` exist. `origin/HEAD` points to `origin/master`, while older history includes a merge from `main`. CI/CD must use an owner-confirmed production branch and should remove ambiguity only after a deliberate repository decision.

## 11. Error handling and resilience findings

### RES-01 — External dependencies have little or no user-facing fallback

Severity: medium  
Evidence: **static-confirmed code; outage behavior requires runtime verification**

Locale/province fetch failures log to console; locale may fall back to Turkish, and province input becomes “Veri yüklenemedi.” Project image, font, Google Drive, WhatsApp, and Maps failures have no meaningful UI fallback.

### RES-02 — Invalid product/category URLs are weakly handled

Severity: medium  
Evidence: **static-confirmed**

Unknown product IDs produce an in-page empty state rather than a 404. Unknown categories produce empty results and the generic title-key fallback. Category parameters are exact Turkish strings, creating fragile deep links.

### RES-03 — Clipboard fallback uses deprecated behavior

Severity: low  
Evidence: **static-confirmed code; browser support requires runtime verification**

Fallback uses `document.execCommand('copy')`. Keep only as a measured compatibility fallback; primary behavior should use the Clipboard API under secure context.

### RES-04 — Catalog toast claims download without confirming it

Severity: low  
Evidence: **static-confirmed code; actual download requires runtime verification**

The success-style toast is shown immediately after `window.open`, regardless of popup blocking, Drive response, or download completion.

## 12. Required runtime verification register

These source-derived conclusions must remain unconfirmed until a browser run is completed:

| Area | What must be observed |
|---|---|
| Header | Transparent/solid transition, logo filter, active link, sticky positioning |
| Mega menu | Hover, focus, keyboard, touch/hybrid behavior, viewport overflow and overlap |
| Mobile navigation | Drawer nesting/close, bottom bar, safe areas, hidden Projects tab, duplicate store drawer impact |
| Dialogs | Existence on each route, opening/closing, focus trap/return, Escape, background scroll |
| Hero slider | Expected null-hint error, pointer/touch/keyboard movement, RTL, resize, reduced motion |
| Products | Parent/leaf filtering, empty categories, title keys, English/Arabic cards, gallery, related ordering |
| i18n | First paint, language switch, refresh persistence, dynamic HTML, duplicate Arabic mobile key effect, RTL layout |
| Search | Matching, localized results, empty/no-match state, click navigation |
| WhatsApp | Popup policy, duplicate launch experience, encoded text, opener behavior, clipboard |
| Catalog | Popup/download, form reachability, toast accuracy |
| Installation | Autoplay attempt, controls, close/pause, media transfer |
| Projects | Modal availability by route, copied/missing translations, featured links |
| Store finder | Keyboard/mouse/mobile combobox, stale results, multi-store hiding, links, duplicate drawer |
| Accessibility | Keyboard-only completion, focus visibility, semantics, screen-reader announcements |
| Performance | Network waterfall, JS/DOM cost, Core Web Vitals, image/font transfer and caching |

## 13. Recommended owner decision order

No recommendation below is authorization to implement it.

1. Supply the Cloudflare/dashboard inputs for `BLOCK-01` and confirm whether working tree or deployed commit is authoritative.
2. Confirm business content: store records, project records/images, phone/email/address/hours, certifications, marketing claims, catalog file, and product fields.
3. Approve corrections in rebuild section 15.
4. Decide dormant features: product modal, quick view, catalog lead form, dark theme, ratings/reviews/specs/fabrics/weight.
5. Decide empty categories and store multiple-match behavior.
6. Approve public canonical routes and locale/SEO strategy.
7. Approve security/accessibility/SEO audit fixes beyond the already approved stack/media/data work.
8. Connect a browser and complete the runtime register on the current site before using it as a visual parity baseline.
9. Build and validate the new preview Worker; cut production over only after explicit sign-off and rollback rehearsal.
