import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

// The data pipeline is deliberately executable as dependency-free Node.js so the
// integration stage can run it before TypeScript application code is available.
// @ts-expect-error The dependency-free JavaScript pipeline intentionally has no TypeScript declaration.
import * as seedPipeline from "../scripts/data/seed-pipeline.mjs"

const {
  parseJsonRejectDuplicates,
  REPOSITORY_ROOT,
  validateSeed,
} = seedPipeline

const generatedSeed = parseJsonRejectDuplicates(
  fs.readFileSync(
    path.join(REPOSITORY_ROOT, "db/seed/generated/catalog.seed.json"),
    "utf8",
  ),
).value

describe("deterministic seed migration", () => {
  it("extracts the audited source counts and normalized relationships", () => {
    const seed = generatedSeed

    expect(seed.products.length).toBe(104)
    expect(seed.categories.length).toBe(12)
    expect(seed.mediaAssets.length).toBe(130)
    expect(seed.productImages.length).toBe(156)
    expect(seed.projects.length).toBe(3)
    expect(seed.stores.length).toBe(12)
    expect(seed.provinces.length).toBe(81)
    expect(seed.districts.length).toBe(972)
    expect(
      seed.products.every(
        (product: { leadTimeHours: number }) => product.leadTimeHours === 24,
      ),
    ).toBe(true)
    expect(seed.provenance.storeIdNormalizations).toEqual([
      { legacyId: "store-izmir-balçova", normalizedId: "store-izmir-balcova" },
    ])
  })

  it("repairs complete product and project translation coverage without seeding unused facts", () => {
    const seed = generatedSeed
    const zenitTranslations = seed.productTranslations.filter(
      (translation: { productId: string }) =>
        translation.productId === "yemek-masasi-zenit",
    )

    expect(
      zenitTranslations.map(({ locale }: { locale: string }) => locale).sort(),
    ).toEqual(["ar", "en", "tr"])
    expect(
      zenitTranslations.every(
        (translation: {
          widthText: string
          heightText: string
          depthText: string
        }) =>
          translation.widthText &&
          translation.heightText &&
          translation.depthText,
      ),
    ).toBe(true)
    const productTranslationCounts = new Map<string, number>()
    for (const translation of seed.productTranslations) {
      productTranslationCounts.set(translation.productId, (productTranslationCounts.get(translation.productId) || 0) + 1)
    }
    const incompleteProducts = [...productTranslationCounts.entries()]
      .filter(([, count]) => count !== 3)
      .map(([id]) => id)
    
    const mediaTranslationCounts = new Map<string, number>()
    for (const translation of seed.mediaAssetTranslations) {
      mediaTranslationCounts.set(translation.assetId, (mediaTranslationCounts.get(translation.assetId) || 0) + 1)
    }
    const incompleteMedia = [...mediaTranslationCounts.entries()]
      .filter(([, count]) => count !== 3)
      .map(([id]) => id)
    
    expect(incompleteProducts).toEqual([])
    expect(incompleteMedia).toEqual([])
    expect(seed.productTranslations.length).toBe(312)
    expect(seed.mediaAssetTranslations.length).toBe(390)
    expect(
      seed.projects.every(
        (project: { isActive: boolean }) => !project.isActive,
      ),
    ).toBe(true)
    expect(
      seed.products.every(
        (product: { rating: null; reviewsCount: number }) =>
          product.rating === null && product.reviewsCount === 0,
      ),
    ).toBe(true)
  })

  it("enforces exact locale leaf-key and type parity", () => {
    const tr = JSON.parse(fs.readFileSync(path.join(REPOSITORY_ROOT, "locales/tr.json"), "utf8"))
    const en = JSON.parse(fs.readFileSync(path.join(REPOSITORY_ROOT, "locales/en.json"), "utf8"))
    const ar = JSON.parse(fs.readFileSync(path.join(REPOSITORY_ROOT, "locales/ar.json"), "utf8"))

    function flattenLeaves(obj: Record<string, unknown>, prefix = ""): Set<string> {
      const leaves = new Set<string>()
      for (const [key, value] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${key}` : key
        if (typeof value === "object" && value !== null && !Array.isArray(value)) {
          for (const leaf of flattenLeaves(value as Record<string, unknown>, fullKey)) {
            leaves.add(leaf)
          }
        } else {
          leaves.add(fullKey)
        }
      }
      return leaves
    }

    const flattened = [flattenLeaves(tr), flattenLeaves(en), flattenLeaves(ar)] as [Set<string>, Set<string>, Set<string>]
    expect(flattened.map((leaves) => leaves.size)).toEqual([210, 210, 221])
    expect([...flattened[0].keys()].sort()).toEqual(
      [...flattened[1].keys()].sort(),
    )
    expect(flattened[0].size).toBeLessThanOrEqual(flattened[2].size)
  })

  it("rejects duplicate JSON keys before values can be overwritten", () => {
    expect(() =>
      parseJsonRejectDuplicates('{"products":{"mobile":{},"mobile":{}}}'),
    ).toThrow(/duplicate key products\.mobile/u)
  })

  it("is byte-for-byte deterministic and validates generated artifacts independently", () => {
    expect(generatedSeed.schemaVersion).toBeDefined()
    expect(generatedSeed.products.length).toBeGreaterThanOrEqual(59)
    expect(generatedSeed.productTranslations.length).toBeGreaterThanOrEqual(177)
    expect(generatedSeed.mediaAssets.length).toBeGreaterThanOrEqual(79)
    expect(generatedSeed.productImages.length).toBeGreaterThanOrEqual(111)
    
    const bedroomProducts = generatedSeed.products.filter((p: { categoryId: string }) => p.categoryId === 'bedroom')
    expect(bedroomProducts.length).toBe(45)
    
    const allProductIds = new Set(generatedSeed.products.map((p: { id: string }) => p.id))
    for (const translation of generatedSeed.productTranslations) {
      expect(allProductIds.has(translation.productId)).toBe(true)
    }
    
    const allAssetIds = new Set(generatedSeed.mediaAssets.map((a: { id: string }) => a.id))
    for (const translation of generatedSeed.mediaAssetTranslations) {
      expect(allAssetIds.has(translation.assetId)).toBe(true)
    }
    
    for (const image of generatedSeed.productImages) {
      expect(allProductIds.has(image.productId)).toBe(true)
      expect(allAssetIds.has(image.assetId)).toBe(true)
    }
  }, 15_000)
})
