# Deterministic seed handoff

`npm run data:generate` extracts the audited legacy source literals from `app.js`,
`stores.js`, `turkey-cities.json`, and `locales/*.json`. It verifies normalized
source hashes against commit `88e4067`, applies only the approved Section 15
repairs, and writes schema-neutral seed artifacts to `generated/`.

The generated catalog preserves source ordering and relationships while using
lowercase ASCII IDs, complete locale rows, normalized 24-hour lead times,
validated E.164 phones, checksummed local-media metadata, and contiguous
association positions. It intentionally does not contain executable migration
SQL because the Database Agent owns D1 migrations and the integration schema may
change before merge.

Projects and stores are present but inactive until the owner verifies the audited
business content. Local product assets have deterministic future R2 keys but are
marked `pending-upload`; project URLs require an owner-approved R2 replacement or
explicit remote-asset approval. No upload or remote database operation is
performed by this tooling.

Run:

```sh
npm run data:generate
npm run data:check
```

`data:check` regenerates in memory, rejects generated JSON duplicate keys, checks
byte-for-byte repeatability, and independently validates counts, translations,
IDs, references, positions, source assets, phones, and normalization.

## Local D1 integration boundary

`adapter.ts` is the only mapping layer between this schema-neutral artifact and
the Database Agent's migrations. It also adapts the generated rows to the
Validation Agent's `SeedValidationManifest`; it does not duplicate either the
source dataset or the D1 schema.

The following command prepares and applies the seed only to Wrangler's local D1
state. The generated SQL is written under ignored `.wrangler/` state:

```sh
npm run db:seed:local
npm run db:integrity:local
```

This path deliberately uses staged product R2 keys and the six staged external
project URLs only to validate local relational behavior. It is not evidence that
media exists in R2 and is not authorization to apply the seed to preview or
production. `validation-report.json.readyForD1Apply` remains `false` until the
owner-approved media work is completed separately.
