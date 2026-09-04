import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { basename, join } from "node:path"
import { fileURLToPath } from "node:url"
import test from "node:test"
import { DatabaseSync } from "node:sqlite"

const dbDirectory = fileURLToPath(new URL(".", import.meta.url))
const migrationDirectory = join(dbDirectory, "migrations")
const integritySql = readFileSync(
  join(dbDirectory, "queries", "validate_integrity.sql"),
  "utf8",
)
const migrationFiles = [
  "0001_catalog.sql",
  "0002_projects_stores_content.sql",
  "0003_query_indexes.sql",
]

const expectedTables = [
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

const expectedIndexes = [
  "one_default_locale",
  "one_main_image_per_product",
  "product_materials_by_material_product",
  "products_by_category_active_order",
  "projects_by_active_order",
  "stores_by_province_active_order",
]

function applyMigrations(database) {
  for (const migrationFile of migrationFiles) {
    database.exec(readFileSync(join(migrationDirectory, migrationFile), "utf8"))
  }
}

function schemaSnapshot(database) {
  return database
    .prepare(
      `SELECT type, name, tbl_name, sql
       FROM sqlite_schema
       WHERE name NOT LIKE 'sqlite_%'
       ORDER BY type, name`,
    )
    .all()
}

function violationNames(database) {
  return integritySql
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean)
    .flatMap((statement) => database.prepare(statement).all())
    .map((row) => row.invariant_name)
    .sort()
}

function seedMinimalValidProduct(database) {
  database.exec(`
    INSERT INTO locales (code, name, direction, is_default) VALUES
      ('tr', 'Türkçe', 'ltr', 1),
      ('en', 'English', 'ltr', 0),
      ('ar', 'العربية', 'rtl', 0);

    INSERT INTO categories (id) VALUES ('chairs');
    INSERT INTO products (id, category_id, lead_time_hours)
      VALUES ('sample-product', 'chairs', 24);

    INSERT INTO product_translations (
      product_id, locale, title, subtitle, description,
      width_text, height_text, depth_text, lead_time_text
    ) VALUES
      ('sample-product', 'tr', 'Ürün', 'Alt başlık', 'Açıklama', '1', '2', '3', '24 Saat'),
      ('sample-product', 'en', 'Product', 'Subtitle', 'Description', '1', '2', '3', '24 Hours'),
      ('sample-product', 'ar', 'منتج', 'عنوان فرعي', 'وصف', '1', '2', '3', '24 ساعة');
  `)
}

test("migrations apply from empty databases with foreign keys enabled and reproducible schema", async () => {
  const verificationDirectory = await mkdtemp(join(tmpdir(), "sehzade-db-"))
  const firstPath = join(verificationDirectory, "first.sqlite")
  const secondPath = join(verificationDirectory, "second.sqlite")

  try {
    const first = new DatabaseSync(firstPath)
    const second = new DatabaseSync(secondPath)

    try {
      applyMigrations(first)
      applyMigrations(second)

      assert.equal(first.prepare("PRAGMA foreign_keys").get().foreign_keys, 1)
      assert.deepEqual(schemaSnapshot(first), schemaSnapshot(second))

      const tables = first
        .prepare(
          `SELECT name FROM sqlite_schema
           WHERE type = 'table' AND name NOT LIKE 'sqlite_%'
           ORDER BY name`,
        )
        .all()
        .map((row) => row.name)
      assert.deepEqual(tables, expectedTables)

      const indexes = first
        .prepare(
          `SELECT name FROM sqlite_schema
           WHERE type = 'index' AND name NOT LIKE 'sqlite_%'
           ORDER BY name`,
        )
        .all()
        .map((row) => row.name)
      assert.deepEqual(indexes, expectedIndexes)
    } finally {
      first.close()
      second.close()
    }
  } finally {
    await rm(verificationDirectory, { recursive: true, force: true })
  }
})

test("documented checks, foreign keys, unique positions, and partial indexes reject invalid rows", () => {
  const database = new DatabaseSync(":memory:")

  try {
    applyMigrations(database)

    database
      .prepare(
        "INSERT INTO locales (code, name, direction, is_default) VALUES (?, ?, ?, ?)",
      )
      .run("tr", "Türkçe", "ltr", 1)

    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO locales (code, name, direction, is_default) VALUES (?, ?, ?, ?)",
          )
          .run("en", "English", "ltr", 1),
      /UNIQUE constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO locales (code, name, direction, is_default) VALUES (?, ?, ?, ?)",
          )
          .run("de", "Deutsch", "ltr", 0),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO locales (code, name, direction, is_default) VALUES (?, ?, ?, ?)",
          )
          .run("en", "English", "sideways", 0),
      /CHECK constraint failed/,
    )

    database.exec(`
      INSERT INTO locales (code, name, direction) VALUES
        ('en', 'English', 'ltr'),
        ('ar', 'العربية', 'rtl');
      INSERT INTO categories (id) VALUES ('chairs');
    `)

    assert.throws(
      () =>
        database
          .prepare("INSERT INTO categories (id, is_active) VALUES (?, ?)")
          .run("invalid-category", 2),
      /CHECK constraint failed/,
    )

    assert.throws(
      () =>
        database
          .prepare("INSERT INTO products (id, category_id) VALUES (?, ?)")
          .run("missing-category-product", "missing-category"),
      /FOREIGN KEY constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO products (id, category_id, is_new) VALUES (?, ?, ?)",
          )
          .run("invalid-boolean-product", "chairs", 2),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO products (id, category_id, reviews_count) VALUES (?, ?, ?)",
          )
          .run("invalid-review-product", "chairs", -1),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO products (id, category_id, lead_time_hours) VALUES (?, ?, ?)",
          )
          .run("invalid-lead-time-product", "chairs", -1),
      /CHECK constraint failed/,
    )

    database.exec(`
      INSERT INTO products (id, category_id) VALUES ('sample-product', 'chairs');
      INSERT INTO media_assets (id, kind, provider, r2_key)
        VALUES ('main-image', 'image', 'r2', 'products/sample/main.jpg');
      INSERT INTO media_assets (id, kind, provider, r2_key)
        VALUES ('second-image', 'image', 'r2', 'products/sample/second.jpg');
      INSERT INTO product_images (product_id, asset_id, role, position)
        VALUES ('sample-product', 'main-image', 'main', 0);
    `)

    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO product_images (product_id, asset_id, role, position) VALUES (?, ?, ?, ?)",
          )
          .run("sample-product", "second-image", "main", 1),
      /UNIQUE constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO product_images (product_id, asset_id, role, position) VALUES (?, ?, ?, ?)",
          )
          .run("sample-product", "second-image", "gallery", 0),
      /UNIQUE constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO product_images (product_id, asset_id, role, position) VALUES (?, ?, ?, ?)",
          )
          .run("sample-product", "second-image", "primary", 1),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO media_assets (id, kind, provider) VALUES (?, ?, ?)",
          )
          .run("invalid-asset", "audio", "r2"),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO media_assets (id, kind, provider, r2_key) VALUES (?, ?, ?, ?)",
          )
          .run("invalid-provider-asset", "image", "filesystem", "image.jpg"),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO media_assets (id, kind, provider) VALUES (?, ?, ?)",
          )
          .run("missing-locator-asset", "image", "r2"),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO projects (id, year, is_active) VALUES (?, ?, ?)",
          )
          .run("invalid-project", 2026, 2),
      /CHECK constraint failed/,
    )

    database
      .prepare("INSERT INTO projects (id, year) VALUES (?, ?)")
      .run("sample-project", 2026)
    assert.throws(
      () =>
        database
          .prepare(
            "INSERT INTO project_images (project_id, asset_id, role, position) VALUES (?, ?, ?, ?)",
          )
          .run("sample-project", "second-image", "main", 0),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            `INSERT INTO stores (
               id, region_type, city_name, district_name, latitude, longitude
             ) VALUES (?, ?, ?, ?, ?, ?)`,
          )
          .run("invalid-region-store", "warehouse", "City", "District", 0, 0),
      /CHECK constraint failed/,
    )
    assert.throws(
      () =>
        database
          .prepare(
            `INSERT INTO stores (
               id, region_type, city_name, district_name, latitude, longitude
             ) VALUES (?, ?, ?, ?, ?, ?)`,
          )
          .run("invalid-store", "domestic", "City", "District", 91, 0),
      /CHECK constraint failed/,
    )
  } finally {
    database.close()
  }
})

test("post-seed validator enforces exact-count and contiguous-order invariants without triggers", () => {
  const database = new DatabaseSync(":memory:")

  try {
    applyMigrations(database)
    assert.ok(violationNames(database).includes("exactly_one_default_locale"))
    seedMinimalValidProduct(database)

    assert.deepEqual(violationNames(database), [
      "exactly_one_main_image_per_active_product",
    ])

    database.exec(`
      INSERT INTO media_assets (id, kind, provider, r2_key)
        VALUES ('main-image', 'image', 'r2', 'products/sample/main.jpg');
      INSERT INTO product_images (product_id, asset_id, role, position)
        VALUES ('sample-product', 'main-image', 'main', 0);
    `)
    assert.deepEqual(violationNames(database), [])

    database.exec(`
      INSERT INTO media_assets (id, kind, provider, r2_key)
        VALUES ('gallery-image', 'image', 'r2', 'products/sample/gallery.jpg');
      INSERT INTO product_images (product_id, asset_id, role, position)
        VALUES ('sample-product', 'gallery-image', 'gallery', 2);
    `)
    assert.ok(
      violationNames(database).includes("contiguous_product_image_positions"),
    )
  } finally {
    database.close()
  }
})

test("the migration sequence is explicitly versioned and ordered", () => {
  assert.deepEqual(
    migrationFiles.map((migrationFile) => basename(migrationFile)),
    [...migrationFiles].sort(),
  )
})
