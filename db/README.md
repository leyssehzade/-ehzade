# D1 database boundary

This directory owns the approved D1 schema and database-facing contracts from
`docs/REBUILD_SPEC.md`. It contains no business seed data.

## Versioned migrations

Migrations are ordered lexically and configured through the local `DB` binding
in `wrangler.jsonc`:

1. `0001_catalog.sql` creates locales, categories, products, materials,
   fabrics, media, product associations, and product specifications.
2. `0002_projects_stores_content.sql` creates projects, geography, stores, site
   settings, and localized site content.
3. `0003_query_indexes.sql` adds the four query indexes required by the rebuild
   specification.

For a local-only D1 apply:

```powershell
npx.cmd wrangler d1 migrations apply DB --local
```

Never remove `--local` unless a separately authorized release process supplies
and confirms the target environment.

## Integrity validation

`queries/validate_integrity.sql` is a post-seed validator. Each returned row in
any result set is an invariant violation; a valid completed seed returns zero
rows across all result sets. It checks the three-locale set, exactly one default
locale, exactly one main image per active product, required active-entity
translations, public slug format, contiguous gallery/featured-product
positions, E.164/display phone pairs, and foreign keys.

The validator deliberately reports violations on an empty migrated database.
This preserves valid empty-to-seeded ordering while still making the Section
15.6 completion rules deterministic. No integrity trigger constrains seed
ordering. Partial unique indexes enforce at most one default locale and at most
one main image per product.

Run the local schema verification harness with:

```powershell
node --test db/verify.mjs
```

After a local seed/import, run the integrity query against the same local D1
state:

```powershell
npx.cmd wrangler d1 execute DB --local --file=db/queries/validate_integrity.sql
```
