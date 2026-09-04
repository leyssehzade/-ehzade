PRAGMA foreign_keys = ON;

CREATE TABLE locales (
  code TEXT PRIMARY KEY CHECK (code IN ('tr', 'en', 'ar')),
  name TEXT NOT NULL,
  direction TEXT NOT NULL CHECK (direction IN ('ltr', 'rtl')),
  is_default INTEGER NOT NULL DEFAULT 0 CHECK (is_default IN (0, 1))
);

CREATE UNIQUE INDEX one_default_locale
ON locales(is_default) WHERE is_default = 1;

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
