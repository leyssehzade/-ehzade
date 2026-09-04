import { SUPPORTED_LOCALES, type SupportedLocale } from "./domain/search.ts"
import { isValidE164 } from "./domain/whatsapp.ts"

export const EXPECTED_SEED_COUNTS = {
  products: 59,
  projects: 3,
  stores: 12,
  provinces: 81,
} as const

export const VALIDATION_CATEGORIES = [
  "expected_entity_counts",
  "duplicate_ids",
  "required_fields",
  "duplicate_json_object_keys",
  "locale_flattened_key_parity",
  "locale_leaf_type_parity",
  "translation_completeness",
  "invalid_foreign_keys",
  "invalid_product_project_references",
  "missing_media_references",
  "invalid_gallery_ordering",
  "duplicate_main_images",
  "invalid_e164_phones",
  "category_hierarchy_errors",
  "unexpected_deterministic_seed_count_changes",
] as const

export type ValidationCategory = (typeof VALIDATION_CATEGORIES)[number]
export type ValidationStatus = "pass" | "fail" | "not-run"

export interface ValidationIssue {
  code: string
  message: string
  path?: string
}

export interface ValidationCategoryResult {
  category: ValidationCategory
  label: string
  status: ValidationStatus
  issues: ValidationIssue[]
}

export interface ValidationReport {
  ok: boolean
  results: ValidationCategoryResult[]
}

export type TranslationRecord = Record<string, unknown>
export type EntityTranslations = Partial<Record<string, TranslationRecord>>

export interface LocaleSeedRecord {
  code: string
  isDefault: boolean
}

export interface TranslatedSeedRecord {
  translations: EntityTranslations
  active?: boolean
}

export interface CategorySeedRecord extends TranslatedSeedRecord {
  id: string
  parentId: string | null
  sortOrder?: number
}

export interface MaterialSeedRecord extends TranslatedSeedRecord {
  id: string
  sortOrder?: number
}

export interface PositionedMediaReference {
  assetId: string
  role: string
  position: number
}

export interface ProductSeedRecord extends TranslatedSeedRecord {
  id: string
  categoryId: string
  materialIds: readonly string[]
  images: readonly PositionedMediaReference[]
  sortOrder?: number
}

export interface PositionedProductReference {
  productId: string
  position: number
}

export interface ProjectSeedRecord extends TranslatedSeedRecord {
  id: string
  images: readonly PositionedMediaReference[]
  featuredProducts: readonly PositionedProductReference[]
  sortOrder?: number
}

export interface StoreSeedRecord extends TranslatedSeedRecord {
  id: string
  provinceCode: string | null
  cityName: string
  districtName: string
  latitude: number
  longitude: number
  phoneDisplay?: string | null
  phoneE164?: string | null
  mobileDisplay?: string | null
  mobileE164?: string | null
  sortOrder?: number
}

export interface ProvinceSeedRecord {
  code: string
  name: string
  sortOrder?: number
}

export interface MediaAssetSeedRecord extends TranslatedSeedRecord {
  id: string
  sortOrder?: number
}

export interface PublicPhoneRecord {
  id: string
  display: string
  e164: string
}

/**
 * This is a validation interchange contract, not a D1 schema. Database/Data
 * agents can adapt their rows or deterministic manifest into this shape.
 */
export interface SeedValidationManifest {
  locales: readonly LocaleSeedRecord[]
  categories: readonly CategorySeedRecord[]
  materials: readonly MaterialSeedRecord[]
  products: readonly ProductSeedRecord[]
  projects: readonly ProjectSeedRecord[]
  stores: readonly StoreSeedRecord[]
  provinces: readonly ProvinceSeedRecord[]
  mediaAssets: readonly MediaAssetSeedRecord[]
  publicPhones?: readonly PublicPhoneRecord[]
}

export interface SeedCounts {
  products: number
  projects: number
  stores: number
  provinces: number
  categories: number
  materials: number
  mediaAssets: number
  productImages: number
  projectImages: number
  projectProducts: number
  productMaterials: number
}

export interface DeterministicSeedSnapshot {
  counts: SeedCounts
  fingerprint: string
}

export interface SeedValidationOptions {
  expectedCounts?: Partial<SeedCounts>
  deterministicBaseline?: {
    counts?: Partial<SeedCounts>
    fingerprint?: string
  }
  requiredLocales?: readonly string[]
  requiredTranslationFields?: Partial<
    Record<TranslatedEntityKind, readonly string[]>
  >
  duplicateObjectKeys?: readonly DuplicateJsonKey[]
}

type TranslatedEntityKind =
  "category" | "material" | "product" | "project" | "store" | "mediaAsset"

const CATEGORY_LABELS: Record<ValidationCategory, string> = {
  expected_entity_counts: "Expected entity counts",
  duplicate_ids: "Duplicate IDs",
  required_fields: "Required fields",
  duplicate_json_object_keys: "Duplicate JSON/object keys",
  locale_flattened_key_parity: "Locale flattened-key parity",
  locale_leaf_type_parity: "Locale leaf-type parity",
  translation_completeness: "Translation completeness",
  invalid_foreign_keys: "Invalid foreign keys",
  invalid_product_project_references: "Invalid product/project references",
  missing_media_references: "Missing media references",
  invalid_gallery_ordering: "Invalid gallery ordering",
  duplicate_main_images: "Duplicate main images",
  invalid_e164_phones: "Invalid E.164 phones",
  category_hierarchy_errors: "Category hierarchy errors",
  unexpected_deterministic_seed_count_changes:
    "Unexpected deterministic seed count changes",
}

const SEED_CATEGORIES = new Set<ValidationCategory>([
  "expected_entity_counts",
  "duplicate_ids",
  "required_fields",
  "translation_completeness",
  "invalid_foreign_keys",
  "invalid_product_project_references",
  "missing_media_references",
  "invalid_gallery_ordering",
  "duplicate_main_images",
  "invalid_e164_phones",
  "category_hierarchy_errors",
  "unexpected_deterministic_seed_count_changes",
])

const LOCALE_CATEGORIES = new Set<ValidationCategory>([
  "duplicate_json_object_keys",
  "locale_flattened_key_parity",
  "locale_leaf_type_parity",
])

const DEFAULT_TRANSLATION_FIELDS: Record<
  TranslatedEntityKind,
  readonly string[]
> = {
  category: ["name"],
  material: ["name"],
  product: [
    "title",
    "subtitle",
    "description",
    "widthText",
    "heightText",
    "depthText",
    "leadTimeText",
  ],
  project: [
    "title",
    "category",
    "location",
    "scope",
    "client",
    "architect",
    "description",
  ],
  store: ["name", "address"],
  mediaAsset: ["altText"],
}

function issueMap(): Map<ValidationCategory, ValidationIssue[]> {
  return new Map(
    VALIDATION_CATEGORIES.map((category) => [category, []] as const),
  )
}

function addIssue(
  issues: Map<ValidationCategory, ValidationIssue[]>,
  category: ValidationCategory,
  issue: ValidationIssue,
): void {
  issues.get(category)?.push(issue)
}

function buildReport(
  issues: Map<ValidationCategory, ValidationIssue[]>,
  executedCategories: ReadonlySet<ValidationCategory>,
): ValidationReport {
  const results = VALIDATION_CATEGORIES.map((category) => {
    const categoryIssues = issues.get(category) ?? []
    const status: ValidationStatus = !executedCategories.has(category)
      ? "not-run"
      : categoryIssues.length > 0
        ? "fail"
        : "pass"

    return {
      category,
      label: CATEGORY_LABELS[category],
      status,
      issues: categoryIssues,
    }
  })

  return {
    ok: results.every((result) => result.status !== "fail"),
    results,
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

function getValueAtPath(value: unknown, path: string): unknown {
  let current = value

  for (const segment of path.split(".")) {
    if (
      typeof current !== "object" ||
      current === null ||
      Array.isArray(current) ||
      !(segment in current)
    ) {
      return undefined
    }

    current = (current as Record<string, unknown>)[segment]
  }

  return current
}

function validateDuplicateIds(
  issues: Map<ValidationCategory, ValidationIssue[]>,
  collectionName: string,
  values: readonly string[],
): void {
  const seen = new Set<string>()

  for (const [index, value] of values.entries()) {
    if (seen.has(value)) {
      addIssue(issues, "duplicate_ids", {
        code: "duplicate_id",
        path: `${collectionName}[${index}]`,
        message: `${collectionName} contains duplicate ID ${JSON.stringify(value)}.`,
      })
    }

    seen.add(value)
  }
}

function validateRequiredId(
  issues: Map<ValidationCategory, ValidationIssue[]>,
  path: string,
  id: string,
): void {
  if (!isNonEmptyString(id)) {
    addIssue(issues, "required_fields", {
      code: "missing_id",
      path,
      message: "A non-empty ID is required.",
    })
    return
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    addIssue(issues, "required_fields", {
      code: "invalid_public_id",
      path,
      message: `ID ${JSON.stringify(id)} must be a lowercase ASCII slug.`,
    })
  }
}

function validateEntityTranslations(
  issues: Map<ValidationCategory, ValidationIssue[]>,
  kind: TranslatedEntityKind,
  id: string,
  translations: EntityTranslations,
  active: boolean | undefined,
  requiredLocales: readonly string[],
  fields: readonly string[],
  localeIds: ReadonlySet<string>,
): void {
  for (const locale of Object.keys(translations)) {
    if (!localeIds.has(locale)) {
      addIssue(issues, "invalid_foreign_keys", {
        code: "invalid_translation_locale",
        path: `${kind}s.${id}.translations.${locale}`,
        message: `Translation locale ${JSON.stringify(locale)} is not declared.`,
      })
    }
  }

  if (active === false) {
    return
  }

  for (const locale of requiredLocales) {
    const translation = translations[locale]

    if (!translation) {
      addIssue(issues, "translation_completeness", {
        code: "missing_translation",
        path: `${kind}s.${id}.translations.${locale}`,
        message: `Active ${kind} ${JSON.stringify(id)} is missing its ${locale} translation.`,
      })
      continue
    }

    for (const field of fields) {
      const value = getValueAtPath(translation, field)

      if (!isNonEmptyString(value)) {
        addIssue(issues, "translation_completeness", {
          code: "missing_translation_field",
          path: `${kind}s.${id}.translations.${locale}.${field}`,
          message: `Required ${locale} translation field ${JSON.stringify(field)} is empty or missing.`,
        })
      }
    }
  }
}

function validatePositions(
  issues: Map<ValidationCategory, ValidationIssue[]>,
  path: string,
  values: readonly { position: number }[],
): void {
  const positions = values.map(({ position }) => position)
  const uniquePositions = new Set(positions)

  if (
    positions.some((position) => !Number.isInteger(position) || position < 0) ||
    uniquePositions.size !== positions.length
  ) {
    addIssue(issues, "invalid_gallery_ordering", {
      code: "invalid_or_duplicate_position",
      path,
      message: "Positions must be unique non-negative integers.",
    })
    return
  }

  const sortedPositions = [...positions].sort((left, right) => left - right)
  const isContiguous = sortedPositions.every(
    (position, index) => position === index,
  )

  if (!isContiguous) {
    addIssue(issues, "invalid_gallery_ordering", {
      code: "non_contiguous_positions",
      path,
      message: `Positions must be contiguous from zero; received ${sortedPositions.join(", ")}.`,
    })
  }
}

function validatePhonePair(
  issues: Map<ValidationCategory, ValidationIssue[]>,
  path: string,
  display: string | null | undefined,
  e164: string | null | undefined,
): void {
  const hasDisplay = isNonEmptyString(display)
  const hasE164 = isNonEmptyString(e164)

  if (!hasDisplay && !hasE164) {
    return
  }

  if (!hasDisplay || !hasE164 || !isValidE164(e164)) {
    addIssue(issues, "invalid_e164_phones", {
      code: "invalid_phone_pair",
      path,
      message:
        "A public phone needs both a display value and a canonical E.164 value.",
    })
  }
}

function countManifest(manifest: SeedValidationManifest): SeedCounts {
  return {
    products: manifest.products.length,
    projects: manifest.projects.length,
    stores: manifest.stores.length,
    provinces: manifest.provinces.length,
    categories: manifest.categories.length,
    materials: manifest.materials.length,
    mediaAssets: manifest.mediaAssets.length,
    productImages: manifest.products.reduce(
      (count, product) => count + product.images.length,
      0,
    ),
    projectImages: manifest.projects.reduce(
      (count, project) => count + project.images.length,
      0,
    ),
    projectProducts: manifest.projects.reduce(
      (count, project) => count + project.featuredProducts.length,
      0,
    ),
    productMaterials: manifest.products.reduce(
      (count, product) => count + product.materialIds.length,
      0,
    ),
  }
}

function sortSeedRecords<T extends { id: string; sortOrder?: number }>(
  values: readonly T[],
): T[] {
  return [...values].sort(
    (left, right) =>
      (left.sortOrder ?? 0) - (right.sortOrder ?? 0) ||
      left.id.localeCompare(right.id),
  )
}

function stableSerialize(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableSerialize).join(",")}]`
  }

  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value as Record<string, unknown>).sort(
      ([left], [right]) => left.localeCompare(right),
    )

    return `{${entries
      .map(
        ([key, childValue]) =>
          `${JSON.stringify(key)}:${stableSerialize(childValue)}`,
      )
      .join(",")}}`
  }

  return JSON.stringify(value)
}

function fnv1a32(value: string): string {
  let hash = 0x811c9dc5

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193)
  }

  return (hash >>> 0).toString(16).padStart(8, "0")
}

/** Produces a stable local snapshot without network, credentials, or D1 access. */
export function createDeterministicSeedSnapshot(
  manifest: SeedValidationManifest,
): DeterministicSeedSnapshot {
  const normalized = {
    locales: [...manifest.locales].sort((left, right) =>
      left.code.localeCompare(right.code),
    ),
    categories: sortSeedRecords(manifest.categories),
    materials: sortSeedRecords(manifest.materials),
    products: sortSeedRecords(manifest.products).map((product) => ({
      ...product,
      images: [...product.images].sort(
        (left, right) => left.position - right.position,
      ),
    })),
    projects: sortSeedRecords(manifest.projects).map((project) => ({
      ...project,
      images: [...project.images].sort(
        (left, right) => left.position - right.position,
      ),
      featuredProducts: [...project.featuredProducts].sort(
        (left, right) => left.position - right.position,
      ),
    })),
    stores: sortSeedRecords(manifest.stores),
    provinces: [...manifest.provinces].sort(
      (left, right) =>
        (left.sortOrder ?? 0) - (right.sortOrder ?? 0) ||
        left.code.localeCompare(right.code),
    ),
    mediaAssets: sortSeedRecords(manifest.mediaAssets),
    publicPhones: [...(manifest.publicPhones ?? [])].sort((left, right) =>
      left.id.localeCompare(right.id),
    ),
  }
  const serialized = stableSerialize(normalized)

  return {
    counts: countManifest(manifest),
    fingerprint: `fnv1a32:${fnv1a32(serialized)}`,
  }
}

export function validateSeedManifest(
  manifest: SeedValidationManifest,
  options: SeedValidationOptions = {},
): ValidationReport {
  const issues = issueMap()
  const executed = new Set(SEED_CATEGORIES)

  if (options.duplicateObjectKeys) {
    executed.add("duplicate_json_object_keys")
    for (const duplicate of options.duplicateObjectKeys) {
      addIssue(issues, "duplicate_json_object_keys", {
        code: "duplicate_json_key",
        path: `${duplicate.document}${duplicate.objectPath}`,
        message: `Duplicate object key ${JSON.stringify(duplicate.key)} is discarded by JSON parsing.`,
      })
    }
  }

  const expectedCounts: Partial<SeedCounts> = {
    ...EXPECTED_SEED_COUNTS,
    ...options.expectedCounts,
  }
  const actualCounts = countManifest(manifest)

  for (const [name, expected] of Object.entries(expectedCounts) as [
    keyof SeedCounts,
    number,
  ][]) {
    if (actualCounts[name] !== expected) {
      addIssue(issues, "expected_entity_counts", {
        code: "unexpected_entity_count",
        path: name,
        message: `Expected ${expected} ${name}; received ${actualCounts[name]}.`,
      })
    }
  }

  const collections: readonly [string, readonly string[]][] = [
    ["locales", manifest.locales.map(({ code }) => code)],
    ["categories", manifest.categories.map(({ id }) => id)],
    ["materials", manifest.materials.map(({ id }) => id)],
    ["products", manifest.products.map(({ id }) => id)],
    ["projects", manifest.projects.map(({ id }) => id)],
    ["stores", manifest.stores.map(({ id }) => id)],
    ["provinces", manifest.provinces.map(({ code }) => code)],
    ["mediaAssets", manifest.mediaAssets.map(({ id }) => id)],
  ]

  for (const [name, ids] of collections) {
    validateDuplicateIds(issues, name, ids)
  }

  const defaultLocales = manifest.locales.filter(({ isDefault }) => isDefault)
  if (defaultLocales.length !== 1) {
    addIssue(issues, "required_fields", {
      code: "invalid_default_locale_count",
      path: "locales",
      message: `Exactly one default locale is required; received ${defaultLocales.length}.`,
    })
  }

  manifest.locales.forEach((locale, index) => {
    if (!isNonEmptyString(locale.code)) {
      addIssue(issues, "required_fields", {
        code: "missing_locale_code",
        path: `locales[${index}].code`,
        message: "Locale code is required.",
      })
    }
  })

  manifest.categories.forEach((category, index) => {
    validateRequiredId(issues, `categories[${index}].id`, category.id)
  })
  manifest.materials.forEach((material, index) => {
    validateRequiredId(issues, `materials[${index}].id`, material.id)
  })
  manifest.products.forEach((product, index) => {
    validateRequiredId(issues, `products[${index}].id`, product.id)
    if (!isNonEmptyString(product.categoryId)) {
      addIssue(issues, "required_fields", {
        code: "missing_product_category",
        path: `products[${index}].categoryId`,
        message: "Product category ID is required.",
      })
    }
    if (product.images.length === 0) {
      addIssue(issues, "required_fields", {
        code: "missing_product_images",
        path: `products[${index}].images`,
        message: "A product must have an ordered image association.",
      })
    }
  })
  manifest.projects.forEach((project, index) => {
    validateRequiredId(issues, `projects[${index}].id`, project.id)
    if (project.images.length === 0) {
      addIssue(issues, "required_fields", {
        code: "missing_project_images",
        path: `projects[${index}].images`,
        message: "A project must have an ordered image association.",
      })
    }
  })
  manifest.stores.forEach((store, index) => {
    validateRequiredId(issues, `stores[${index}].id`, store.id)
    for (const [field, value] of [
      ["cityName", store.cityName],
      ["districtName", store.districtName],
    ] as const) {
      if (!isNonEmptyString(value)) {
        addIssue(issues, "required_fields", {
          code: "missing_store_field",
          path: `stores[${index}].${field}`,
          message: `Store ${field} is required.`,
        })
      }
    }
    if (
      !Number.isFinite(store.latitude) ||
      store.latitude < -90 ||
      store.latitude > 90 ||
      !Number.isFinite(store.longitude) ||
      store.longitude < -180 ||
      store.longitude > 180
    ) {
      addIssue(issues, "required_fields", {
        code: "invalid_store_coordinates",
        path: `stores[${index}]`,
        message: "Store coordinates are missing or outside valid ranges.",
      })
    }
  })
  manifest.provinces.forEach((province, index) => {
    if (!isNonEmptyString(province.code) || !isNonEmptyString(province.name)) {
      addIssue(issues, "required_fields", {
        code: "missing_province_field",
        path: `provinces[${index}]`,
        message: "Province code and name are required.",
      })
    }
  })
  manifest.mediaAssets.forEach((asset, index) => {
    validateRequiredId(issues, `mediaAssets[${index}].id`, asset.id)
  })

  const requiredLocales =
    options.requiredLocales ?? (SUPPORTED_LOCALES as readonly SupportedLocale[])
  const localeIds = new Set(manifest.locales.map(({ code }) => code))
  const translationFields = {
    ...DEFAULT_TRANSLATION_FIELDS,
    ...options.requiredTranslationFields,
  }

  const translatedCollections: readonly [
    TranslatedEntityKind,
    readonly ({ id: string } & TranslatedSeedRecord)[],
  ][] = [
    ["category", manifest.categories],
    ["material", manifest.materials],
    ["product", manifest.products],
    ["project", manifest.projects],
    ["store", manifest.stores],
    ["mediaAsset", manifest.mediaAssets],
  ]

  for (const [kind, entities] of translatedCollections) {
    for (const entity of entities) {
      validateEntityTranslations(
        issues,
        kind,
        entity.id,
        entity.translations,
        entity.active,
        requiredLocales,
        translationFields[kind],
        localeIds,
      )
    }
  }

  const categoryIds = new Set(manifest.categories.map(({ id }) => id))
  const materialIds = new Set(manifest.materials.map(({ id }) => id))
  const provinceIds = new Set(manifest.provinces.map(({ code }) => code))
  const productIds = new Set(manifest.products.map(({ id }) => id))
  const mediaIds = new Set(manifest.mediaAssets.map(({ id }) => id))

  for (const category of manifest.categories) {
    if (category.parentId !== null && !categoryIds.has(category.parentId)) {
      addIssue(issues, "invalid_foreign_keys", {
        code: "invalid_category_parent",
        path: `categories.${category.id}.parentId`,
        message: `Parent category ${JSON.stringify(category.parentId)} does not exist.`,
      })
      addIssue(issues, "category_hierarchy_errors", {
        code: "missing_category_parent",
        path: `categories.${category.id}.parentId`,
        message: `Category hierarchy references missing parent ${JSON.stringify(category.parentId)}.`,
      })
    }
  }

  for (const product of manifest.products) {
    if (!categoryIds.has(product.categoryId)) {
      addIssue(issues, "invalid_foreign_keys", {
        code: "invalid_product_category",
        path: `products.${product.id}.categoryId`,
        message: `Category ${JSON.stringify(product.categoryId)} does not exist.`,
      })
    }

    for (const [index, materialId] of product.materialIds.entries()) {
      if (!materialIds.has(materialId)) {
        addIssue(issues, "invalid_foreign_keys", {
          code: "invalid_product_material",
          path: `products.${product.id}.materialIds[${index}]`,
          message: `Material ${JSON.stringify(materialId)} does not exist.`,
        })
      }
    }
  }

  for (const store of manifest.stores) {
    if (store.provinceCode !== null && !provinceIds.has(store.provinceCode)) {
      addIssue(issues, "invalid_foreign_keys", {
        code: "invalid_store_province",
        path: `stores.${store.id}.provinceCode`,
        message: `Province ${JSON.stringify(store.provinceCode)} does not exist.`,
      })
    }
  }

  for (const project of manifest.projects) {
    for (const [index, reference] of project.featuredProducts.entries()) {
      if (!productIds.has(reference.productId)) {
        addIssue(issues, "invalid_product_project_references", {
          code: "invalid_featured_product",
          path: `projects.${project.id}.featuredProducts[${index}]`,
          message: `Featured product ${JSON.stringify(reference.productId)} does not exist.`,
        })
      }
    }
  }

  for (const [kind, entities] of [
    ["products", manifest.products],
    ["projects", manifest.projects],
  ] as const) {
    const allowedRoles =
      kind === "products"
        ? new Set(["main", "gallery"])
        : new Set(["hero", "gallery"])

    for (const entity of entities) {
      validatePositions(issues, `${kind}.${entity.id}.images`, entity.images)
      const seenAssets = new Set<string>()

      for (const [index, image] of entity.images.entries()) {
        if (!allowedRoles.has(image.role)) {
          addIssue(issues, "invalid_gallery_ordering", {
            code: "invalid_media_role",
            path: `${kind}.${entity.id}.images[${index}].role`,
            message: `Role ${JSON.stringify(image.role)} is not valid for ${kind}.`,
          })
        }

        if (!mediaIds.has(image.assetId)) {
          addIssue(issues, "missing_media_references", {
            code: "missing_media_asset",
            path: `${kind}.${entity.id}.images[${index}]`,
            message: `Media asset ${JSON.stringify(image.assetId)} does not exist.`,
          })
        }

        if (seenAssets.has(image.assetId)) {
          addIssue(issues, "invalid_gallery_ordering", {
            code: "duplicate_gallery_asset",
            path: `${kind}.${entity.id}.images[${index}]`,
            message: `Media asset ${JSON.stringify(image.assetId)} is associated more than once.`,
          })
        }
        seenAssets.add(image.assetId)
      }
    }
  }

  for (const product of manifest.products) {
    const mainImages = product.images.filter(({ role }) => role === "main")

    if (mainImages.length > 1) {
      addIssue(issues, "duplicate_main_images", {
        code: "duplicate_main_image",
        path: `products.${product.id}.images`,
        message: `Product has ${mainImages.length} main images; exactly one is allowed.`,
      })
    }

    if (mainImages.length !== 1 || mainImages[0]?.position !== 0) {
      addIssue(issues, "invalid_gallery_ordering", {
        code: "invalid_main_image",
        path: `products.${product.id}.images`,
        message: "Exactly one main image must occupy gallery position zero.",
      })
    }
  }

  for (const project of manifest.projects) {
    const heroImages = project.images.filter(({ role }) => role === "hero")

    if (heroImages.length !== 1 || heroImages[0]?.position !== 0) {
      addIssue(issues, "invalid_gallery_ordering", {
        code: "invalid_project_hero",
        path: `projects.${project.id}.images`,
        message: "Exactly one project hero must occupy gallery position zero.",
      })
    }

    validatePositions(
      issues,
      `projects.${project.id}.featuredProducts`,
      project.featuredProducts,
    )
  }

  for (const store of manifest.stores) {
    validatePhonePair(
      issues,
      `stores.${store.id}.phone`,
      store.phoneDisplay,
      store.phoneE164,
    )
    validatePhonePair(
      issues,
      `stores.${store.id}.mobile`,
      store.mobileDisplay,
      store.mobileE164,
    )
  }
  for (const phone of manifest.publicPhones ?? []) {
    validatePhonePair(
      issues,
      `publicPhones.${phone.id}`,
      phone.display,
      phone.e164,
    )
  }

  const categoryById = new Map(
    manifest.categories.map((category) => [category.id, category] as const),
  )
  const completed = new Set<string>()

  for (const category of manifest.categories) {
    if (completed.has(category.id)) {
      continue
    }

    const path: string[] = []
    const indexes = new Map<string, number>()
    let current: CategorySeedRecord | undefined = category

    while (current) {
      const cycleStart = indexes.get(current.id)
      if (cycleStart !== undefined) {
        const cycle = [...path.slice(cycleStart), current.id]
        addIssue(issues, "category_hierarchy_errors", {
          code: "category_cycle",
          path: `categories.${category.id}`,
          message: `Category cycle detected: ${cycle.join(" -> ")}.`,
        })
        break
      }
      if (completed.has(current.id)) {
        break
      }

      indexes.set(current.id, path.length)
      path.push(current.id)
      current =
        current.parentId === null
          ? undefined
          : categoryById.get(current.parentId)
    }

    path.forEach((id) => completed.add(id))
  }

  const snapshot = createDeterministicSeedSnapshot(manifest)
  const deterministicCounts = {
    ...EXPECTED_SEED_COUNTS,
    ...options.deterministicBaseline?.counts,
  }

  for (const [name, expected] of Object.entries(deterministicCounts) as [
    keyof SeedCounts,
    number,
  ][]) {
    if (snapshot.counts[name] !== expected) {
      addIssue(issues, "unexpected_deterministic_seed_count_changes", {
        code: "deterministic_count_changed",
        path: name,
        message: `Deterministic seed count changed for ${name}: expected ${expected}, received ${snapshot.counts[name]}.`,
      })
    }
  }

  const baselineFingerprint = options.deterministicBaseline?.fingerprint
  if (
    baselineFingerprint !== undefined &&
    snapshot.fingerprint !== baselineFingerprint
  ) {
    addIssue(issues, "unexpected_deterministic_seed_count_changes", {
      code: "deterministic_fingerprint_changed",
      path: "fingerprint",
      message: `Deterministic seed fingerprint changed: expected ${baselineFingerprint}, received ${snapshot.fingerprint}.`,
    })
  }

  return buildReport(issues, executed)
}

export interface DuplicateJsonKey {
  document: string
  objectPath: string
  key: string
}

export interface ParsedJsonDocument {
  value: unknown
  duplicateKeys: DuplicateJsonKey[]
}

class DuplicateKeyScanner {
  private index = 0
  readonly duplicateKeys: DuplicateJsonKey[] = []
  private readonly source: string
  private readonly document: string

  constructor(source: string, document: string) {
    this.source = source
    this.document = document
  }

  scan(): DuplicateJsonKey[] {
    this.skipWhitespace()
    this.scanValue("$")
    return this.duplicateKeys
  }

  private scanValue(path: string): void {
    this.skipWhitespace()
    const character = this.source[this.index]

    if (character === "{") {
      this.scanObject(path)
      return
    }
    if (character === "[") {
      this.scanArray(path)
      return
    }
    if (character === '"') {
      this.scanString()
      return
    }

    while (
      this.index < this.source.length &&
      !/[\s,\]}]/.test(this.source[this.index] ?? "")
    ) {
      this.index += 1
    }
  }

  private scanObject(path: string): void {
    this.index += 1
    this.skipWhitespace()
    const keys = new Set<string>()

    while (this.index < this.source.length && this.source[this.index] !== "}") {
      const key = this.scanString()
      if (keys.has(key)) {
        this.duplicateKeys.push({
          document: this.document,
          objectPath: path,
          key,
        })
      }
      keys.add(key)

      this.skipWhitespace()
      this.index += 1 // colon; JSON.parse already established valid syntax
      this.scanValue(propertyPath(path, key))
      this.skipWhitespace()

      if (this.source[this.index] === ",") {
        this.index += 1
        this.skipWhitespace()
      }
    }

    this.index += 1
  }

  private scanArray(path: string): void {
    this.index += 1
    this.skipWhitespace()
    let itemIndex = 0

    while (this.index < this.source.length && this.source[this.index] !== "]") {
      this.scanValue(`${path}[${itemIndex}]`)
      itemIndex += 1
      this.skipWhitespace()

      if (this.source[this.index] === ",") {
        this.index += 1
        this.skipWhitespace()
      }
    }

    this.index += 1
  }

  private scanString(): string {
    const start = this.index
    this.index += 1

    while (this.index < this.source.length) {
      const character = this.source[this.index]
      if (character === "\\") {
        this.index += 2
        continue
      }
      this.index += 1
      if (character === '"') {
        break
      }
    }

    return JSON.parse(this.source.slice(start, this.index)) as string
  }

  private skipWhitespace(): void {
    while (/\s/.test(this.source[this.index] ?? "")) {
      this.index += 1
    }
  }
}

function propertyPath(parent: string, property: string): string {
  return /^[A-Za-z_$][\w$]*$/.test(property)
    ? `${parent}.${property}`
    : `${parent}[${JSON.stringify(property)}]`
}

/** Parses JSON while retaining duplicate-key evidence JSON.parse discards. */
export function parseJsonDocument(
  source: string,
  document = "document",
): ParsedJsonDocument {
  const value: unknown = JSON.parse(source)
  const scanner = new DuplicateKeyScanner(source, document)

  return {
    value,
    duplicateKeys: scanner.scan(),
  }
}

type LocaleLeafType =
  "array" | "boolean" | "null" | "number" | "object" | "string"

function localeLeafType(value: unknown): LocaleLeafType {
  if (value === null) return "null"
  if (Array.isArray(value)) return "array"
  return typeof value as LocaleLeafType
}

export function flattenLocaleLeafTypes(
  value: unknown,
  parentPath = "",
): Map<string, LocaleLeafType> {
  const leaves = new Map<string, LocaleLeafType>()

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    leaves.set(parentPath, localeLeafType(value))
    return leaves
  }

  const entries = Object.entries(value as Record<string, unknown>)
  if (entries.length === 0) {
    leaves.set(parentPath, "object")
    return leaves
  }

  for (const [key, childValue] of entries) {
    const childPath = parentPath ? `${parentPath}.${key}` : key
    for (const [path, type] of flattenLocaleLeafTypes(childValue, childPath)) {
      leaves.set(path, type)
    }
  }

  return leaves
}

export function validateLocaleDocuments(
  documents: Readonly<Record<string, string>>,
  requiredLocales: readonly string[] = SUPPORTED_LOCALES,
): ValidationReport {
  const issues = issueMap()
  const flattenedByLocale = new Map<string, Map<string, LocaleLeafType>>()

  for (const locale of requiredLocales) {
    const source = documents[locale]
    if (source === undefined) {
      addIssue(issues, "locale_flattened_key_parity", {
        code: "missing_locale_document",
        path: locale,
        message: `Locale document ${JSON.stringify(locale)} was not supplied.`,
      })
      continue
    }

    try {
      const parsed = parseJsonDocument(source, locale)
      flattenedByLocale.set(locale, flattenLocaleLeafTypes(parsed.value))

      for (const duplicate of parsed.duplicateKeys) {
        addIssue(issues, "duplicate_json_object_keys", {
          code: "duplicate_json_key",
          path: `${duplicate.document}${duplicate.objectPath}`,
          message: `Duplicate object key ${JSON.stringify(duplicate.key)} is discarded by JSON parsing.`,
        })
      }
    } catch (error) {
      addIssue(issues, "duplicate_json_object_keys", {
        code: "invalid_json_document",
        path: locale,
        message: `Invalid locale JSON: ${error instanceof Error ? error.message : String(error)}.`,
      })
    }
  }

  const allKeys = new Set<string>()
  for (const flattened of flattenedByLocale.values()) {
    flattened.forEach((_type, key) => allKeys.add(key))
  }

  for (const key of [...allKeys].sort()) {
    const availableTypes = requiredLocales
      .map((locale) => ({
        locale,
        type: flattenedByLocale.get(locale)?.get(key),
      }))
      .filter(
        (entry): entry is { locale: string; type: LocaleLeafType } =>
          entry.type !== undefined,
      )

    for (const locale of requiredLocales) {
      if (!flattenedByLocale.get(locale)?.has(key)) {
        addIssue(issues, "locale_flattened_key_parity", {
          code: "missing_locale_key",
          path: `${locale}.${key}`,
          message: `Locale ${locale} is missing flattened key ${JSON.stringify(key)}.`,
        })
      }
    }

    const expectedType = availableTypes[0]?.type
    if (expectedType === undefined) {
      continue
    }

    for (const { locale, type } of availableTypes.slice(1)) {
      if (type !== expectedType) {
        addIssue(issues, "locale_leaf_type_parity", {
          code: "locale_leaf_type_mismatch",
          path: `${locale}.${key}`,
          message: `Locale leaf ${JSON.stringify(key)} has type ${type}; expected ${expectedType}.`,
        })
      }
    }
  }

  return buildReport(issues, LOCALE_CATEGORIES)
}

export function mergeValidationReports(
  ...reports: readonly ValidationReport[]
): ValidationReport {
  const issues = issueMap()
  const executed = new Set<ValidationCategory>()

  for (const report of reports) {
    for (const result of report.results) {
      if (result.status !== "not-run") {
        executed.add(result.category)
      }
      issues.get(result.category)?.push(...result.issues)
    }
  }

  return buildReport(issues, executed)
}

export function formatValidationReport(report: ValidationReport): string {
  const lines: string[] = []

  for (const result of report.results) {
    const marker =
      result.status === "pass"
        ? "PASS"
        : result.status === "fail"
          ? "FAIL"
          : "NOT RUN"
    lines.push(
      `[${marker}] ${result.label}: ${result.issues.length} error${result.issues.length === 1 ? "" : "s"}`,
    )

    for (const issue of result.issues) {
      lines.push(
        `  - ${issue.code}${issue.path ? ` (${issue.path})` : ""}: ${issue.message}`,
      )
    }
  }

  const failed = report.results.filter(({ status }) => status === "fail").length
  const passed = report.results.filter(({ status }) => status === "pass").length
  const notRun = report.results.filter(
    ({ status }) => status === "not-run",
  ).length
  lines.push(`Summary: ${passed} passed, ${failed} failed, ${notRun} not run.`)

  return lines.join("\n")
}
