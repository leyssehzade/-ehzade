-- Run only after a seed/import has completed. An empty migrated database is
-- intentionally allowed, but these queries will report its missing invariants.
-- Any row in any result set is an integrity violation. Standalone SELECTs keep
-- the validator read-only and within D1's bounded compound-SELECT term count.

WITH required_locales(locale) AS (
  VALUES ('tr'), ('en'), ('ar')
)
SELECT
  'supported_locale_set' AS invariant_name,
  required_locales.locale AS entity,
  'required locale row is missing' AS detail
FROM required_locales
LEFT JOIN locales ON locales.code = required_locales.locale
WHERE locales.code IS NULL
ORDER BY entity;

SELECT
  'exactly_one_default_locale' AS invariant_name,
  'locales' AS entity,
  printf(
    'expected 1 default locale, found %d',
    (SELECT COUNT(*) FROM locales WHERE is_default = 1)
  ) AS detail
WHERE (SELECT COUNT(*) FROM locales WHERE is_default = 1) <> 1;

SELECT
  'exactly_one_main_image_per_active_product' AS invariant_name,
  products.id AS entity,
  printf(
    'expected 1 main image, found %d',
    SUM(CASE WHEN product_images.role = 'main' THEN 1 ELSE 0 END)
  ) AS detail
FROM products
LEFT JOIN product_images ON product_images.product_id = products.id
WHERE products.is_active = 1
GROUP BY products.id
HAVING SUM(CASE WHEN product_images.role = 'main' THEN 1 ELSE 0 END) <> 1
ORDER BY entity;

WITH required_locales(locale) AS (
  VALUES ('tr'), ('en'), ('ar')
)
SELECT
  'active_product_translation_coverage' AS invariant_name,
  products.id || ':' || required_locales.locale AS entity,
  'active product translation is missing' AS detail
FROM products
CROSS JOIN required_locales
LEFT JOIN product_translations
  ON product_translations.product_id = products.id
  AND product_translations.locale = required_locales.locale
WHERE products.is_active = 1
  AND product_translations.product_id IS NULL
ORDER BY entity;

WITH required_locales(locale) AS (
  VALUES ('tr'), ('en'), ('ar')
)
SELECT
  'active_project_translation_coverage' AS invariant_name,
  projects.id || ':' || required_locales.locale AS entity,
  'active project translation is missing' AS detail
FROM projects
CROSS JOIN required_locales
LEFT JOIN project_translations
  ON project_translations.project_id = projects.id
  AND project_translations.locale = required_locales.locale
WHERE projects.is_active = 1
  AND project_translations.project_id IS NULL
ORDER BY entity;

WITH required_locales(locale) AS (
  VALUES ('tr'), ('en'), ('ar')
)
SELECT
  'active_store_translation_coverage' AS invariant_name,
  stores.id || ':' || required_locales.locale AS entity,
  'active store translation is missing' AS detail
FROM stores
CROSS JOIN required_locales
LEFT JOIN store_translations
  ON store_translations.store_id = stores.id
  AND store_translations.locale = required_locales.locale
WHERE stores.is_active = 1
  AND store_translations.store_id IS NULL
ORDER BY entity;

SELECT
  'immutable_public_id_format' AS invariant_name,
  'category:' || id AS entity,
  'ID must be a non-empty lowercase ASCII slug without edge or repeated hyphens' AS detail
FROM categories
WHERE id = ''
  OR id GLOB '*[^a-z0-9-]*'
  OR id LIKE '-%'
  OR id LIKE '%-'
  OR id LIKE '%--%'
ORDER BY entity;

SELECT
  'immutable_public_id_format' AS invariant_name,
  'product:' || id AS entity,
  'ID must be a non-empty lowercase ASCII slug without edge or repeated hyphens' AS detail
FROM products
WHERE id = ''
  OR id GLOB '*[^a-z0-9-]*'
  OR id LIKE '-%'
  OR id LIKE '%-'
  OR id LIKE '%--%'
ORDER BY entity;

SELECT
  'immutable_public_id_format' AS invariant_name,
  'material:' || id AS entity,
  'ID must be a non-empty lowercase ASCII slug without edge or repeated hyphens' AS detail
FROM materials
WHERE id = ''
  OR id GLOB '*[^a-z0-9-]*'
  OR id LIKE '-%'
  OR id LIKE '%-'
  OR id LIKE '%--%'
ORDER BY entity;

SELECT
  'immutable_public_id_format' AS invariant_name,
  'fabric:' || id AS entity,
  'ID must be a non-empty lowercase ASCII slug without edge or repeated hyphens' AS detail
FROM fabrics
WHERE id = ''
  OR id GLOB '*[^a-z0-9-]*'
  OR id LIKE '-%'
  OR id LIKE '%-'
  OR id LIKE '%--%'
ORDER BY entity;

SELECT
  'immutable_public_id_format' AS invariant_name,
  'media_asset:' || id AS entity,
  'ID must be a non-empty lowercase ASCII slug without edge or repeated hyphens' AS detail
FROM media_assets
WHERE id = ''
  OR id GLOB '*[^a-z0-9-]*'
  OR id LIKE '-%'
  OR id LIKE '%-'
  OR id LIKE '%--%'
ORDER BY entity;

SELECT
  'immutable_public_id_format' AS invariant_name,
  'project:' || id AS entity,
  'ID must be a non-empty lowercase ASCII slug without edge or repeated hyphens' AS detail
FROM projects
WHERE id = ''
  OR id GLOB '*[^a-z0-9-]*'
  OR id LIKE '-%'
  OR id LIKE '%-'
  OR id LIKE '%--%'
ORDER BY entity;

SELECT
  'immutable_public_id_format' AS invariant_name,
  'store:' || id AS entity,
  'ID must be a non-empty lowercase ASCII slug without edge or repeated hyphens' AS detail
FROM stores
WHERE id = ''
  OR id GLOB '*[^a-z0-9-]*'
  OR id LIKE '-%'
  OR id LIKE '%-'
  OR id LIKE '%--%'
ORDER BY entity;

SELECT
  'contiguous_product_image_positions' AS invariant_name,
  product_images.product_id AS entity,
  printf(
    'positions must be contiguous from zero (count=%d, min=%d, max=%d)',
    COUNT(*),
    MIN(product_images.position),
    MAX(product_images.position)
  ) AS detail
FROM product_images
GROUP BY product_images.product_id
HAVING MIN(product_images.position) <> 0
  OR MAX(product_images.position) <> COUNT(*) - 1
ORDER BY entity;

SELECT
  'contiguous_project_image_positions' AS invariant_name,
  project_images.project_id AS entity,
  printf(
    'positions must be contiguous from zero (count=%d, min=%d, max=%d)',
    COUNT(*),
    MIN(project_images.position),
    MAX(project_images.position)
  ) AS detail
FROM project_images
GROUP BY project_images.project_id
HAVING MIN(project_images.position) <> 0
  OR MAX(project_images.position) <> COUNT(*) - 1
ORDER BY entity;

SELECT
  'contiguous_featured_product_positions' AS invariant_name,
  project_products.project_id AS entity,
  printf(
    'positions must be contiguous from zero (count=%d, min=%d, max=%d)',
    COUNT(*),
    MIN(project_products.position),
    MAX(project_products.position)
  ) AS detail
FROM project_products
GROUP BY project_products.project_id
HAVING MIN(project_products.position) <> 0
  OR MAX(project_products.position) <> COUNT(*) - 1
ORDER BY entity;

SELECT
  'public_phone_e164_pair' AS invariant_name,
  stores.id || ':phone' AS entity,
  'phone requires both a display value and a valid +[8-15 digits] E.164 value' AS detail
FROM stores
WHERE (stores.phone_display IS NULL) <> (stores.phone_e164 IS NULL)
  OR (
    stores.phone_e164 IS NOT NULL
    AND (
      LENGTH(stores.phone_e164) NOT BETWEEN 9 AND 16
      OR SUBSTR(stores.phone_e164, 1, 1) <> '+'
      OR SUBSTR(stores.phone_e164, 2, 1) = '0'
      OR SUBSTR(stores.phone_e164, 2) GLOB '*[^0-9]*'
    )
  )
ORDER BY entity;

SELECT
  'public_phone_e164_pair' AS invariant_name,
  stores.id || ':mobile' AS entity,
  'phone requires both a display value and a valid +[8-15 digits] E.164 value' AS detail
FROM stores
WHERE (stores.mobile_display IS NULL) <> (stores.mobile_e164 IS NULL)
  OR (
    stores.mobile_e164 IS NOT NULL
    AND (
      LENGTH(stores.mobile_e164) NOT BETWEEN 9 AND 16
      OR SUBSTR(stores.mobile_e164, 1, 1) <> '+'
      OR SUBSTR(stores.mobile_e164, 2, 1) = '0'
      OR SUBSTR(stores.mobile_e164, 2) GLOB '*[^0-9]*'
    )
  )
ORDER BY entity;

SELECT
  'foreign_key_integrity' AS invariant_name,
  foreign_keys."table" || ':' || COALESCE(CAST(foreign_keys.rowid AS TEXT), 'unknown') AS entity,
  printf(
    'missing parent table=%s foreign_key_index=%d',
    foreign_keys.parent,
    foreign_keys.fkid
  ) AS detail
FROM pragma_foreign_key_check AS foreign_keys
ORDER BY entity;
