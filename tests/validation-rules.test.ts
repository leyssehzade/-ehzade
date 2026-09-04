import { describe, expect, it } from "vitest"

import {
  createDeterministicSeedSnapshot,
  formatValidationReport,
  mergeValidationReports,
  validateLocaleDocuments,
  validateSeedManifest,
  type SeedCounts,
  type ValidationCategory,
  type ValidationReport,
} from "../lib/validation"
import { createValidSeedManifest } from "./fixtures/seed-manifest"

function category(report: ValidationReport, name: ValidationCategory) {
  const match = report.results.find((result) => result.category === name)
  if (!match) throw new Error(`Missing validation category ${name}`)
  return match
}

describe("seed validation", () => {
  it("passes every validation category for a complete deterministic manifest", () => {
    const seedReport = validateSeedManifest(createValidSeedManifest())
    const localeReport = validateLocaleDocuments({
      tr: '{"shared":{"title":"Başlık"}}',
      en: '{"shared":{"title":"Title"}}',
      ar: '{"shared":{"title":"عنوان"}}',
    })
    const report = mergeValidationReports(seedReport, localeReport)

    expect(report.ok).toBe(true)
    expect(report.results).toHaveLength(15)
    expect(report.results.every(({ status }) => status === "pass")).toBe(true)
    expect(formatValidationReport(report)).toContain(
      "[PASS] Translation completeness: 0 errors",
    )
  })

  it("correctly distinguishes all requested failure categories", () => {
    const manifest = structuredClone(createValidSeedManifest())
    const baseline = createDeterministicSeedSnapshot(manifest)
    const firstProduct = manifest.products[0]
    const secondProduct = manifest.products[1]
    const firstProject = manifest.projects[0]
    const firstStore = manifest.stores[0]
    const firstCategory = manifest.categories[0]

    if (
      !firstProduct ||
      !secondProduct ||
      !firstProject ||
      !firstStore ||
      !firstCategory
    ) {
      throw new Error("Synthetic validation fixture is incomplete.")
    }

    manifest.products = manifest.products.slice(0, -1)
    secondProduct.id = firstProduct.id
    firstProduct.categoryId = "missing-category"
    firstProduct.materialIds = ["missing-material"]
    delete firstProduct.translations.ar
    firstProduct.images = [
      { assetId: "missing-media", role: "main", position: 1 },
      { assetId: "another-missing-media", role: "main", position: 1 },
    ]
    firstProject.featuredProducts = [
      { productId: "missing-product", position: 2 },
    ]
    firstStore.cityName = ""
    firstStore.phoneE164 = "90 312 000 00 00"
    firstStore.provinceCode = "missing-province"
    firstCategory.parentId = firstCategory.id

    const expectedCounts: Partial<SeedCounts> = {
      productImages: baseline.counts.productImages,
    }
    const report = validateSeedManifest(manifest, {
      expectedCounts,
      deterministicBaseline: baseline,
    })

    const failingCategories: ValidationCategory[] = [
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
    ]

    for (const name of failingCategories) {
      expect(category(report, name).status, name).toBe("fail")
      expect(category(report, name).issues.length, name).toBeGreaterThan(0)
    }
  })

  it("reports duplicate manifest keys supplied by a strict JSON adapter", () => {
    const report = validateSeedManifest(createValidSeedManifest(), {
      duplicateObjectKeys: [
        { document: "seed.json", objectPath: "$.products[0]", key: "id" },
      ],
    })

    expect(category(report, "duplicate_json_object_keys").status).toBe("fail")
  })
})

describe("deterministic seed behavior", () => {
  it("produces the same fingerprint when ordered records arrive shuffled", () => {
    const original = createValidSeedManifest()
    const shuffled = structuredClone(original)

    shuffled.locales = [...shuffled.locales].reverse()
    shuffled.products = [...shuffled.products].reverse()
    shuffled.projects = [...shuffled.projects].reverse()
    shuffled.stores = [...shuffled.stores].reverse()
    shuffled.provinces = [...shuffled.provinces].reverse()
    shuffled.mediaAssets = [...shuffled.mediaAssets].reverse()

    expect(createDeterministicSeedSnapshot(shuffled)).toEqual(
      createDeterministicSeedSnapshot(original),
    )
  })

  it("detects a content change against a stored deterministic fingerprint", () => {
    const manifest = createValidSeedManifest()
    const baseline = createDeterministicSeedSnapshot(manifest)
    const changed = structuredClone(manifest)
    const title = changed.products[0]?.translations.en?.title

    if (typeof title !== "string" || !changed.products[0]) {
      throw new Error("Synthetic validation fixture is incomplete.")
    }
    changed.products[0].translations.en = {
      ...changed.products[0].translations.en,
      title: `${title} changed`,
    }

    const report = validateSeedManifest(changed, {
      deterministicBaseline: baseline,
    })

    expect(
      category(report, "unexpected_deterministic_seed_count_changes").issues,
    ).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ code: "deterministic_fingerprint_changed" }),
      ]),
    )
  })
})
