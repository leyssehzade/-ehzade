import { readFileSync, readdirSync } from "node:fs"
import path from "node:path"
import { DatabaseSync } from "node:sqlite"

import { describe, expect, it } from "vitest"

import {
  adaptCatalogSeedToValidationManifest,
  createLocalD1SeedSql,
  EXPECTED_D1_SEED_COUNTS,
  EXPECTED_VALIDATION_SEED_COUNTS,
  EXPECTED_VALIDATION_SEED_FINGERPRINT,
  getSeedReadiness,
} from "../db/seed/adapter.ts"
import {
  createDeterministicSeedSnapshot,
  flattenLocaleLeafTypes,
  mergeValidationReports,
  parseJsonDocument,
  validateLocaleDocuments,
  validateSeedManifest,
} from "../lib/validation.ts"

const root = process.cwd()
const migrationDirectory = path.join(root, "db", "migrations")
const integritySql = readFileSync(
  path.join(root, "db", "queries", "validate_integrity.sql"),
  "utf8",
)
const catalogSeedDocument = parseJsonDocument(
  readFileSync(
    path.join(root, "db", "seed", "generated", "catalog.seed.json"),
    "utf8",
  ),
  "catalog.seed.json",
)
const catalogSeed = catalogSeedDocument.value as Parameters<
  typeof createLocalD1SeedSql
>[0]
const validationReport = JSON.parse(
  readFileSync(
    path.join(root, "db", "seed", "generated", "validation-report.json"),
    "utf8",
  ),
) as {
  errors: unknown[]
  readyForD1Apply: boolean
  valid: boolean
}

const applicationTables = [
  "categories",
  "category_translations",
  "districts",
  "fabric_translations",
  "fabrics",
  "locales",
  "material_translations",
  "materials",
  "media_asset_translations",
  "media_assets",
  "product_fabrics",
  "product_images",
  "product_materials",
  "product_spec_translations",
  "product_specs",
  "product_translations",
  "products",
  "project_images",
  "project_products",
  "project_translations",
  "projects",
  "provinces",
  "site_content",
  "site_settings",
  "store_translations",
  "stores",
]

function discoverMigrations(): string[] {
  const migrations = readdirSync(migrationDirectory).filter((file) =>
    /^\d{4}_[a-z0-9_]+\.sql$/.test(file),
  )

  return migrations.toSorted()
}

function applyPendingMigrations(
  database: DatabaseSync,
  migrations = discoverMigrations(),
): string[] {
  database.exec(`
    CREATE TABLE IF NOT EXISTS d1_migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `)
  const applied = new Set(
    database
      .prepare("SELECT name FROM d1_migrations")
      .all()
      .map((row) => String(row.name)),
  )
  const newlyApplied: string[] = []

  for (const migration of migrations) {
    if (applied.has(migration)) {
      continue
    }
    database.exec(
      readFileSync(path.join(migrationDirectory, migration), "utf8"),
    )
    database
      .prepare("INSERT INTO d1_migrations (name) VALUES (?)")
      .run(migration)
    newlyApplied.push(migration)
  }

  return newlyApplied
}

function createMigratedDatabase(): DatabaseSync {
  const database = new DatabaseSync(":memory:")
  applyPendingMigrations(database)
  return database
}

function createSeededDatabase(): DatabaseSync {
  const database = createMigratedDatabase()
  database.exec(createLocalD1SeedSql(catalogSeed))
  return database
}

function scalar(database: DatabaseSync, sql: string): number {
  const row = database.prepare(sql).get() as { value: number }
  return Number(row.value)
}

function integrityViolations(
  database: DatabaseSync,
): Array<Record<string, unknown>> {
  return integritySql
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean)
    .flatMap(
      (statement) =>
        database.prepare(statement).all() as Array<Record<string, unknown>>,
    )
}

function readGeneratedLocaleDocuments(): Record<string, string> {
  return Object.fromEntries(
    ["tr", "en", "ar"].map((locale) => [
      locale,
      readFileSync(
        path.join(root, "i18n", "messages", `${locale}.json`),
        "utf8",
      ),
    ]),
  )
}

describe("Database/Data/Validation integration contracts", () => {
  it("discovers and applies all versioned migrations to a clean database", () => {
    expect(discoverMigrations()).toEqual([
      "0001_catalog.sql",
      "0002_projects_stores_content.sql",
      "0003_query_indexes.sql",
    ])

    const database = new DatabaseSync(":memory:")
    try {
      expect(applyPendingMigrations(database)).toEqual(discoverMigrations())
      expect(
        database
          .prepare(
            `SELECT name FROM sqlite_schema
             WHERE type = 'table'
               AND name NOT LIKE 'sqlite_%'
               AND name <> 'd1_migrations'
             ORDER BY name`,
          )
          .all()
          .map((row) => String(row.name)),
      ).toEqual(applicationTables)
      expect(applicationTables).toHaveLength(26)
      expect(
        scalar(
          database,
          "SELECT foreign_keys AS value FROM pragma_foreign_keys",
        ),
      ).toBe(1)
      expect(
        database
          .prepare(
            `SELECT name FROM sqlite_schema
             WHERE type = 'index' AND sql IS NOT NULL
             ORDER BY name`,
          )
          .all()
          .map((row) => String(row.name)),
      ).toEqual([
        "one_default_locale",
        "one_main_image_per_product",
        "product_materials_by_material_product",
        "products_by_category_active_order",
        "projects_by_active_order",
        "stores_by_province_active_order",
      ])
    } finally {
      database.close()
    }
  })

  it("upgrades the previous migration state and makes reapplication a no-op", () => {
    const database = new DatabaseSync(":memory:")
    try {
      const migrations = discoverMigrations()
      expect(applyPendingMigrations(database, migrations.slice(0, -1))).toEqual(
        migrations.slice(0, -1),
      )
      expect(
        database
          .prepare(
            "SELECT name FROM sqlite_schema WHERE name = 'products_by_category_active_order'",
          )
          .get(),
      ).toBeUndefined()

      expect(applyPendingMigrations(database)).toEqual([
        "0003_query_indexes.sql",
      ])
      const schemaBeforeReapply = database
        .prepare(
          `SELECT type, name, tbl_name, sql FROM sqlite_schema
           WHERE name NOT LIKE 'sqlite_%' ORDER BY type, name`,
        )
        .all()
      expect(applyPendingMigrations(database)).toEqual([])
      expect(
        database
          .prepare(
            `SELECT type, name, tbl_name, sql FROM sqlite_schema
             WHERE name NOT LIKE 'sqlite_%' ORDER BY type, name`,
          )
          .all(),
      ).toEqual(schemaBeforeReapply)
    } finally {
      database.close()
    }
  })

  it("adapts the deterministic seed and locks its counts and fingerprint", () => {
    const manifest = adaptCatalogSeedToValidationManifest(catalogSeed)
    const snapshot = createDeterministicSeedSnapshot(manifest)
    const readiness = getSeedReadiness(validationReport)

    expect(catalogSeedDocument.duplicateKeys).toEqual([])
    expect(snapshot).toEqual({
      counts: EXPECTED_VALIDATION_SEED_COUNTS,
      fingerprint: EXPECTED_VALIDATION_SEED_FINGERPRINT,
    })
    expect(readiness).toEqual({
      localSeedValidationReady: true,
      remoteD1ApplyReady: false,
      stagedMediaMetadataOnly: true,
    })
    expect(manifest.projects.every(({ active }) => active === false)).toBe(true)
    expect(manifest.stores.every(({ active }) => active === false)).toBe(true)

    const locales = validateLocaleDocuments(readGeneratedLocaleDocuments())
    const report = mergeValidationReports(
      locales,
      validateSeedManifest(manifest, {
        deterministicBaseline: {
          counts: EXPECTED_VALIDATION_SEED_COUNTS,
          fingerprint: EXPECTED_VALIDATION_SEED_FINGERPRINT,
        },
        duplicateObjectKeys: catalogSeedDocument.duplicateKeys,
        expectedCounts: EXPECTED_VALIDATION_SEED_COUNTS,
      }),
    )
    expect(report.ok).toBe(true)
    expect(report.results.every(({ status }) => status === "pass")).toBe(true)
  })

  it("applies and reapplies the local seed with exact database row counts", () => {
    const database = createMigratedDatabase()
    try {
      const seedSql = createLocalD1SeedSql(catalogSeed)
      expect(seedSql).toContain("LOCAL-ONLY deterministic seed validation")
      database.exec(seedSql)
      database.exec(seedSql)

      for (const [table, expected] of Object.entries(EXPECTED_D1_SEED_COUNTS)) {
        expect(
          scalar(database, `SELECT COUNT(*) AS value FROM ${table}`),
          table,
        ).toBe(expected)
      }
      expect(
        scalar(
          database,
          "SELECT COUNT(*) AS value FROM projects WHERE is_active = 1",
        ),
      ).toBe(0)
      expect(
        scalar(
          database,
          "SELECT COUNT(*) AS value FROM stores WHERE is_active = 1",
        ),
      ).toBe(0)
      expect(
        scalar(
          database,
          "SELECT COUNT(*) AS value FROM products WHERE is_active = 1",
        ),
      ).toBe(59)
    } finally {
      database.close()
    }
  })

  it("passes foreign keys, integrity SQL, media, gallery, and default-locale checks", () => {
    const database = createSeededDatabase()
    try {
      expect(database.prepare("PRAGMA foreign_key_check").all()).toEqual([])
      expect(integrityViolations(database)).toEqual([])
      expect(
        scalar(
          database,
          "SELECT COUNT(*) AS value FROM locales WHERE is_default = 1",
        ),
      ).toBe(1)
      expect(
        scalar(
          database,
          `SELECT COUNT(*) AS value
           FROM products
           WHERE is_active = 1
             AND (SELECT COUNT(*) FROM product_images
                  WHERE product_id = products.id AND role = 'main') = 1`,
        ),
      ).toBe(59)
      expect(
        scalar(
          database,
          `SELECT COUNT(*) AS value
           FROM product_images
           LEFT JOIN media_assets ON media_assets.id = product_images.asset_id
           WHERE media_assets.id IS NULL`,
        ),
      ).toBe(0)
      expect(
        scalar(
          database,
          `SELECT COUNT(*) AS value FROM (
             SELECT product_id FROM product_images GROUP BY product_id
             HAVING MIN(position) <> 0 OR MAX(position) <> COUNT(*) - 1
           )`,
        ),
      ).toBe(0)
      expect(
        scalar(
          database,
          `SELECT COUNT(*) AS value FROM (
             SELECT project_id FROM project_images GROUP BY project_id
             HAVING MIN(position) <> 0 OR MAX(position) <> COUNT(*) - 1
           )`,
        ),
      ).toBe(0)
    } finally {
      database.close()
    }
  })

  it("enforces duplicate image positions and detects invalid E.164 values", () => {
    const database = createSeededDatabase()
    try {
      database
        .prepare(
          `INSERT INTO media_assets (id, kind, provider, r2_key)
           VALUES ('integration-extra-image', 'image', 'r2', 'local-only/extra.jpg')`,
        )
        .run()
      expect(() =>
        database
          .prepare(
            `INSERT INTO product_images (product_id, asset_id, role, position)
             VALUES ('genc-takim-asli', 'integration-extra-image', 'gallery', 0)`,
          )
          .run(),
      ).toThrow(/UNIQUE constraint failed/)

      database
        .prepare(
          `INSERT INTO stores (
             id, region_type, city_name, district_name, phone_display,
             phone_e164, latitude, longitude, is_active
           ) VALUES ('invalid-phone-store', 'domestic', 'Test', 'Test',
             'invalid', '123', 0, 0, 0)`,
        )
        .run()
      expect(
        integrityViolations(database).some(
          (row) => row.invariant_name === "public_phone_e164_pair",
        ),
      ).toBe(true)
    } finally {
      database.close()
    }
  })

  it("preserves category hierarchy and complete three-locale entity rows", () => {
    const database = createSeededDatabase()
    try {
      expect(
        scalar(
          database,
          `SELECT COUNT(*) AS value
           FROM categories child
           LEFT JOIN categories parent ON parent.id = child.parent_id
           WHERE child.parent_id IS NOT NULL AND parent.id IS NULL`,
        ),
      ).toBe(0)
      expect(
        scalar(
          database,
          `WITH RECURSIVE ancestry(start_id, id, parent_id, path, cycle) AS (
             SELECT id, id, parent_id, ',' || id || ',', 0 FROM categories
             UNION ALL
             SELECT ancestry.start_id, parent.id, parent.parent_id,
                    ancestry.path || parent.id || ',',
                    instr(ancestry.path, ',' || parent.id || ',') > 0
             FROM ancestry
             JOIN categories parent ON parent.id = ancestry.parent_id
             WHERE ancestry.cycle = 0
           )
           SELECT COUNT(*) AS value FROM ancestry WHERE cycle = 1`,
        ),
      ).toBe(0)

      for (const [entities, translations, foreignKey] of [
        ["categories", "category_translations", "category_id"],
        ["materials", "material_translations", "material_id"],
        ["products", "product_translations", "product_id"],
        ["projects", "project_translations", "project_id"],
        ["stores", "store_translations", "store_id"],
        ["media_assets", "media_asset_translations", "asset_id"],
      ]) {
        expect(
          scalar(
            database,
            `SELECT COUNT(*) AS value FROM ${entities} entity
             WHERE (SELECT COUNT(*) FROM ${translations}
                    WHERE ${foreignKey} = entity.id) <> 3`,
          ),
          `${entities} translation completeness`,
        ).toBe(0)
      }
    } finally {
      database.close()
    }
  })

  it("verifies 258 locale leaves and rejects duplicate generated object keys", () => {
    const documents = readGeneratedLocaleDocuments()

    for (const locale of ["tr", "en", "ar"]) {
      const parsed = parseJsonDocument(
        documents[locale] ?? "",
        `${locale}.json`,
      )
      expect(parsed.duplicateKeys, locale).toEqual([])
      expect(flattenLocaleLeafTypes(parsed.value).size, locale).toBe(258)
    }
    expect(
      validateLocaleDocuments(documents)
        .results.filter(({ status }) => status !== "not-run")
        .every(({ status }) => status === "pass"),
    ).toBe(true)
    expect(
      parseJsonDocument('{"same": 1, "same": 2}', "duplicate.json")
        .duplicateKeys,
    ).toHaveLength(1)
  })
})
