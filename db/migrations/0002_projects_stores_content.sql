PRAGMA foreign_keys = ON;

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
