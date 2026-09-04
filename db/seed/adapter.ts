import type {
  EntityTranslations,
  SeedValidationManifest,
} from "../../lib/validation.ts"

type SqlPrimitive = boolean | number | string | null | undefined

interface TranslationRow {
  locale: string
}

interface CatalogSeed {
  locales: Array<{
    code: string
    direction: string
    isDefault: boolean
    name: string
  }>
  categories: Array<{
    id: string
    isActive: boolean
    parentId: string | null
    sortOrder: number
  }>
  categoryTranslations: Array<
    TranslationRow & { categoryId: string; name: string }
  >
  products: Array<{
    categoryId: string
    id: string
    inStock: boolean
    isActive: boolean
    isBestseller: boolean
    isNew: boolean
    leadTimeHours: number
    rating: number | null
    reviewsCount: number
    sortOrder: number
  }>
  productTranslations: Array<
    TranslationRow & {
      depthText: string
      description: string
      heightText: string
      leadTimeText: string
      productId: string
      subtitle: string
      title: string
      widthText: string
      weightText?: string | null
    }
  >
  materials: Array<{ id: string; sortOrder: number }>
  materialTranslations: Array<
    TranslationRow & { materialId: string; name: string }
  >
  mediaAssets: Array<{
    byteSize: number | null
    checksumSha256: string | null
    cloudflareImageId: string | null
    externalUrl: string | null
    height: number | null
    id: string
    kind: string
    mimeType: string | null
    provider: string
    r2Key: string | null
    width: number | null
  }>
  mediaAssetTranslations: Array<
    TranslationRow & { altText: string; assetId: string }
  >
  productImages: Array<{
    assetId: string
    position: number
    productId: string
    role: string
  }>
  productMaterials: Array<{
    materialId: string
    position: number
    productId: string
  }>
  projects: Array<{
    id: string
    isActive: boolean
    sortOrder: number
    year: number
  }>
  projectTranslations: Array<
    TranslationRow & {
      architect: string
      category: string
      client: string
      description: string
      location: string
      projectId: string
      scope: string
      title: string
    }
  >
  projectImages: Array<{
    assetId: string
    position: number
    projectId: string
    role: string
  }>
  projectProducts: Array<{
    position: number
    productId: string
    projectId: string
  }>
  provinces: Array<{ code: string; nameTr: string; sortOrder: number }>
  districts: Array<{ id: number; nameTr: string; provinceCode: string }>
  stores: Array<{
    cityName: string
    districtName: string
    id: string
    isActive: boolean
    latitude: number
    longitude: number
    mobileDisplay: string | null
    mobileE164: string | null
    phoneDisplay: string | null
    phoneE164: string | null
    provinceCode: string | null
    regionType: string
    sortOrder: number
  }>
  storeTranslations: Array<
    TranslationRow & { address: string; name: string; storeId: string }
  >
  siteSettings: Array<{ key: string; value: string }>
}

export interface SeedReadinessReport {
  errors?: unknown[]
  readyForD1Apply?: boolean
  valid?: boolean
}

export const EXPECTED_D1_SEED_COUNTS = {
  locales: 3,
  categories: 12,
  category_translations: 36,
  products: 135,
  product_translations: 405,
  materials: 24,
  material_translations: 72,
  media_assets: 194,
  media_asset_translations: 582,
  product_images: 220,
  product_materials: 343,
  projects: 3,
  project_translations: 9,
  project_images: 6,
  project_products: 6,
  provinces: 81,
  districts: 972,
  stores: 12,
  store_translations: 36,
  site_settings: 6,
} as const

export const EXPECTED_VALIDATION_SEED_COUNTS = {
  products: EXPECTED_D1_SEED_COUNTS.products,
  projects: EXPECTED_D1_SEED_COUNTS.projects,
  stores: EXPECTED_D1_SEED_COUNTS.stores,
  provinces: EXPECTED_D1_SEED_COUNTS.provinces,
  categories: EXPECTED_D1_SEED_COUNTS.categories,
  materials: EXPECTED_D1_SEED_COUNTS.materials,
  mediaAssets: EXPECTED_D1_SEED_COUNTS.media_assets,
  productImages: EXPECTED_D1_SEED_COUNTS.product_images,
  projectImages: EXPECTED_D1_SEED_COUNTS.project_images,
  projectProducts: EXPECTED_D1_SEED_COUNTS.project_products,
  productMaterials: EXPECTED_D1_SEED_COUNTS.product_materials,
} as const

export const EXPECTED_VALIDATION_SEED_FINGERPRINT = "fnv1a32:73231cc2"

function translationsByEntity<T extends TranslationRow>(
  rows: readonly T[],
  entityId: (row: T) => string,
  translation: (row: T) => Record<string, unknown>,
): Map<string, EntityTranslations> {
  const result = new Map<string, EntityTranslations>()

  for (const row of rows) {
    const id = entityId(row)
    const translations = result.get(id) ?? {}
    translations[row.locale] = translation(row)
    result.set(id, translations)
  }

  return result
}

function requireTranslations(
  translations: ReadonlyMap<string, EntityTranslations>,
  id: string,
): EntityTranslations {
  return translations.get(id) ?? {}
}

/**
 * Converts the schema-neutral Data Agent artifact into the Validation Agent's
 * interchange contract without copying or reshaping the source dataset on disk.
 */
export function adaptCatalogSeedToValidationManifest(
  seed: CatalogSeed,
): SeedValidationManifest {
  const categoryTranslations = translationsByEntity(
    seed.categoryTranslations,
    (row) => row.categoryId,
    ({ name }) => ({ name }),
  )
  const materialTranslations = translationsByEntity(
    seed.materialTranslations,
    (row) => row.materialId,
    ({ name }) => ({ name }),
  )
  const productTranslations = translationsByEntity(
    seed.productTranslations,
    (row) => row.productId,
    ({
      depthText,
      description,
      heightText,
      leadTimeText,
      subtitle,
      title,
      widthText,
      weightText,
    }) => ({
      depthText,
      description,
      heightText,
      leadTimeText,
      subtitle,
      title,
      widthText,
      ...(weightText === undefined ? {} : { weightText }),
    }),
  )
  const projectTranslations = translationsByEntity(
    seed.projectTranslations,
    (row) => row.projectId,
    ({ architect, category, client, description, location, scope, title }) => ({
      architect,
      category,
      client,
      description,
      location,
      scope,
      title,
    }),
  )
  const storeTranslations = translationsByEntity(
    seed.storeTranslations,
    (row) => row.storeId,
    ({ address, name }) => ({ address, name }),
  )
  const mediaTranslations = translationsByEntity(
    seed.mediaAssetTranslations,
    (row) => row.assetId,
    ({ altText }) => ({ altText }),
  )

  const productImages = Map.groupBy(
    seed.productImages,
    ({ productId }) => productId,
  )
  const productMaterials = Map.groupBy(
    seed.productMaterials,
    ({ productId }) => productId,
  )
  const projectImages = Map.groupBy(
    seed.projectImages,
    ({ projectId }) => projectId,
  )
  const projectProducts = Map.groupBy(
    seed.projectProducts,
    ({ projectId }) => projectId,
  )
  const settings = new Map(
    seed.siteSettings.map(({ key, value }) => [key, value]),
  )

  return {
    locales: seed.locales.map(({ code, isDefault }) => ({ code, isDefault })),
    categories: seed.categories.map(
      ({ id, isActive, parentId, sortOrder }) => ({
        active: isActive,
        id,
        parentId,
        sortOrder,
        translations: requireTranslations(categoryTranslations, id),
      }),
    ),
    materials: seed.materials.map(({ id, sortOrder }) => ({
      active: true,
      id,
      sortOrder,
      translations: requireTranslations(materialTranslations, id),
    })),
    products: seed.products.map(({ categoryId, id, isActive, sortOrder }) => ({
      active: isActive,
      categoryId,
      id,
      images: (productImages.get(id) ?? []).map(
        ({ assetId, position, role }) => ({ assetId, position, role }),
      ),
      materialIds: (productMaterials.get(id) ?? [])
        .toSorted((left, right) => left.position - right.position)
        .map(({ materialId }) => materialId),
      sortOrder,
      translations: requireTranslations(productTranslations, id),
    })),
    projects: seed.projects.map(({ id, isActive, sortOrder }) => ({
      active: isActive,
      featuredProducts: (projectProducts.get(id) ?? []).map(
        ({ position, productId }) => ({ position, productId }),
      ),
      id,
      images: (projectImages.get(id) ?? []).map(
        ({ assetId, position, role }) => ({ assetId, position, role }),
      ),
      sortOrder,
      translations: requireTranslations(projectTranslations, id),
    })),
    stores: seed.stores.map(
      ({
        cityName,
        districtName,
        id,
        isActive,
        latitude,
        longitude,
        mobileDisplay,
        mobileE164,
        phoneDisplay,
        phoneE164,
        provinceCode,
        sortOrder,
      }) => ({
        active: isActive,
        cityName,
        districtName,
        id,
        latitude,
        longitude,
        mobileDisplay,
        mobileE164,
        phoneDisplay,
        phoneE164,
        provinceCode,
        sortOrder,
        translations: requireTranslations(storeTranslations, id),
      }),
    ),
    provinces: seed.provinces.map(({ code, nameTr, sortOrder }) => ({
      code,
      name: nameTr,
      sortOrder,
    })),
    mediaAssets: seed.mediaAssets.map(({ id }, sortOrder) => ({
      active: true,
      id,
      sortOrder,
      translations: requireTranslations(mediaTranslations, id),
    })),
    publicPhones: [
      {
        display: settings.get("primary_phone_display") ?? "",
        e164: settings.get("whatsapp_phone_e164") ?? "",
        id: "primary-whatsapp",
      },
    ],
  }
}

function sqlLiteral(value: SqlPrimitive): string {
  if (value === null || value === undefined) {
    return "NULL"
  }
  if (typeof value === "boolean") {
    return value ? "1" : "0"
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw new TypeError(`Cannot encode non-finite SQL number ${value}.`)
    }
    return String(value)
  }

  return `'${value.replaceAll("'", "''")}'`
}

function assertIdentifier(value: string): string {
  if (!/^[a-z_][a-z0-9_]*$/.test(value)) {
    throw new TypeError(`Unsafe SQL identifier ${JSON.stringify(value)}.`)
  }
  return value
}

function upsertRows(
  table: string,
  columns: readonly string[],
  conflictColumns: readonly string[],
  rows: readonly (readonly SqlPrimitive[])[],
): string {
  if (rows.length === 0) {
    return ""
  }
  if (rows.some((row) => row.length !== columns.length)) {
    throw new TypeError(`Column/value mismatch while adapting ${table}.`)
  }

  const safeTable = assertIdentifier(table)
  const safeColumns = columns.map(assertIdentifier)
  const safeConflicts = conflictColumns.map(assertIdentifier)
  const updates = safeColumns.filter(
    (column) => !safeConflicts.includes(column),
  )
  const conflictAction =
    updates.length === 0
      ? "DO NOTHING"
      : `DO UPDATE SET ${updates
          .map((column) => `${column} = excluded.${column}`)
          .join(", ")}`

  return `INSERT INTO ${safeTable} (${safeColumns.join(", ")})\nVALUES\n${rows
    .map((row) => `  (${row.map(sqlLiteral).join(", ")})`)
    .join(",\n")}\nON CONFLICT (${safeConflicts.join(", ")}) ${conflictAction};`
}

/**
 * Emits D1-compatible SQL for disposable local validation only. Pending R2 keys
 * and external project URLs are staged metadata; this does not assert that any
 * media exists remotely and must not be used as a preview/production readiness
 * signal.
 */
export function createLocalD1SeedSql(seed: CatalogSeed): string {
  const statements = [
    "-- LOCAL-ONLY deterministic seed validation with staged media metadata.",
    "-- Remote/preview D1 apply remains blocked until media is owner-approved and verified.",
    "PRAGMA foreign_keys = ON;",
    upsertRows(
      "locales",
      ["code", "name", "direction", "is_default"],
      ["code"],
      seed.locales.map(({ code, direction, isDefault, name }) => [
        code,
        name,
        direction,
        isDefault,
      ]),
    ),
    upsertRows(
      "categories",
      ["id", "parent_id", "sort_order", "is_active"],
      ["id"],
      seed.categories.map(({ id, isActive, parentId, sortOrder }) => [
        id,
        parentId,
        sortOrder,
        isActive,
      ]),
    ),
    upsertRows(
      "category_translations",
      ["category_id", "locale", "name"],
      ["category_id", "locale"],
      seed.categoryTranslations.map(({ categoryId, locale, name }) => [
        categoryId,
        locale,
        name,
      ]),
    ),
    upsertRows(
      "materials",
      ["id", "sort_order"],
      ["id"],
      seed.materials.map(({ id, sortOrder }) => [id, sortOrder]),
    ),
    upsertRows(
      "material_translations",
      ["material_id", "locale", "name"],
      ["material_id", "locale"],
      seed.materialTranslations.map(({ locale, materialId, name }) => [
        materialId,
        locale,
        name,
      ]),
    ),
    upsertRows(
      "products",
      [
        "id",
        "category_id",
        "rating",
        "reviews_count",
        "is_new",
        "is_bestseller",
        "in_stock",
        "lead_time_hours",
        "sort_order",
        "is_active",
      ],
      ["id"],
      seed.products.map(
        ({
          categoryId,
          id,
          inStock,
          isActive,
          isBestseller,
          isNew,
          leadTimeHours,
          rating,
          reviewsCount,
          sortOrder,
        }) => [
          id,
          categoryId,
          rating,
          reviewsCount,
          isNew,
          isBestseller,
          inStock,
          leadTimeHours,
          sortOrder,
          isActive,
        ],
      ),
    ),
    upsertRows(
      "product_translations",
      [
        "product_id",
        "locale",
        "title",
        "subtitle",
        "description",
        "width_text",
        "height_text",
        "depth_text",
        "weight_text",
        "lead_time_text",
      ],
      ["product_id", "locale"],
      seed.productTranslations.map(
        ({
          depthText,
          description,
          heightText,
          leadTimeText,
          locale,
          productId,
          subtitle,
          title,
          widthText,
          weightText,
        }) => [
          productId,
          locale,
          title,
          subtitle,
          description,
          widthText,
          heightText,
          depthText,
          weightText,
          leadTimeText,
        ],
      ),
    ),
    upsertRows(
      "media_assets",
      [
        "id",
        "kind",
        "provider",
        "r2_key",
        "cloudflare_image_id",
        "external_url",
        "mime_type",
        "width",
        "height",
        "byte_size",
        "checksum_sha256",
      ],
      ["id"],
      seed.mediaAssets.map(
        ({
          byteSize,
          checksumSha256,
          cloudflareImageId,
          externalUrl,
          height,
          id,
          kind,
          mimeType,
          provider,
          r2Key,
          width,
        }) => [
          id,
          kind,
          provider,
          r2Key,
          cloudflareImageId,
          externalUrl,
          mimeType,
          width,
          height,
          byteSize,
          checksumSha256,
        ],
      ),
    ),
    upsertRows(
      "media_asset_translations",
      ["asset_id", "locale", "alt_text"],
      ["asset_id", "locale"],
      seed.mediaAssetTranslations.map(({ altText, assetId, locale }) => [
        assetId,
        locale,
        altText,
      ]),
    ),
    upsertRows(
      "product_materials",
      ["product_id", "material_id", "position"],
      ["product_id", "material_id"],
      seed.productMaterials.map(({ materialId, position, productId }) => [
        productId,
        materialId,
        position,
      ]),
    ),
    upsertRows(
      "product_images",
      ["product_id", "asset_id", "role", "position"],
      ["product_id", "asset_id"],
      seed.productImages.map(({ assetId, position, productId, role }) => [
        productId,
        assetId,
        role,
        position,
      ]),
    ),
    upsertRows(
      "projects",
      ["id", "year", "sort_order", "is_active"],
      ["id"],
      seed.projects.map(({ id, isActive, sortOrder, year }) => [
        id,
        year,
        sortOrder,
        isActive,
      ]),
    ),
    upsertRows(
      "project_translations",
      [
        "project_id",
        "locale",
        "title",
        "category",
        "location",
        "scope",
        "client",
        "architect",
        "description",
      ],
      ["project_id", "locale"],
      seed.projectTranslations.map(
        ({
          architect,
          category,
          client,
          description,
          locale,
          location,
          projectId,
          scope,
          title,
        }) => [
          projectId,
          locale,
          title,
          category,
          location,
          scope,
          client,
          architect,
          description,
        ],
      ),
    ),
    upsertRows(
      "project_images",
      ["project_id", "asset_id", "role", "position"],
      ["project_id", "asset_id"],
      seed.projectImages.map(({ assetId, position, projectId, role }) => [
        projectId,
        assetId,
        role,
        position,
      ]),
    ),
    upsertRows(
      "project_products",
      ["project_id", "product_id", "position"],
      ["project_id", "product_id"],
      seed.projectProducts.map(({ position, productId, projectId }) => [
        projectId,
        productId,
        position,
      ]),
    ),
    upsertRows(
      "provinces",
      ["code", "name_tr", "sort_order"],
      ["code"],
      seed.provinces.map(({ code, nameTr, sortOrder }) => [
        code,
        nameTr,
        sortOrder,
      ]),
    ),
    upsertRows(
      "districts",
      ["id", "province_code", "name_tr"],
      ["id"],
      seed.districts.map(({ id, nameTr, provinceCode }) => [
        id,
        provinceCode,
        nameTr,
      ]),
    ),
    upsertRows(
      "stores",
      [
        "id",
        "region_type",
        "province_code",
        "city_name",
        "district_name",
        "phone_display",
        "phone_e164",
        "mobile_display",
        "mobile_e164",
        "latitude",
        "longitude",
        "sort_order",
        "is_active",
      ],
      ["id"],
      seed.stores.map(
        ({
          cityName,
          districtName,
          id,
          isActive,
          latitude,
          longitude,
          mobileDisplay,
          mobileE164,
          phoneDisplay,
          phoneE164,
          provinceCode,
          regionType,
          sortOrder,
        }) => [
          id,
          regionType,
          provinceCode,
          cityName,
          districtName,
          phoneDisplay,
          phoneE164,
          mobileDisplay,
          mobileE164,
          latitude,
          longitude,
          sortOrder,
          isActive,
        ],
      ),
    ),
    upsertRows(
      "store_translations",
      ["store_id", "locale", "name", "address"],
      ["store_id", "locale"],
      seed.storeTranslations.map(({ address, locale, name, storeId }) => [
        storeId,
        locale,
        name,
        address,
      ]),
    ),
    upsertRows(
      "site_settings",
      ["key", "value"],
      ["key"],
      seed.siteSettings.map(({ key, value }) => [key, value]),
    ),
  ]

  return `${statements.filter(Boolean).join("\n\n")}\n`
}

export function getSeedReadiness(report: SeedReadinessReport): {
  localSeedValidationReady: boolean
  remoteD1ApplyReady: boolean
  stagedMediaMetadataOnly: true
} {
  return {
    localSeedValidationReady:
      report.valid === true && (report.errors?.length ?? 0) === 0,
    remoteD1ApplyReady: report.readyForD1Apply === true,
    stagedMediaMetadataOnly: true,
  }
}
