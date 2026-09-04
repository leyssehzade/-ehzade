import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

import { describe, expect, it } from "vitest"

import { readLegacyArray } from "./helpers/legacy-data"

interface LegacyProduct {
  id?: unknown
  title?: unknown
  subtitle?: unknown
  category?: unknown
  image?: unknown
  gallery?: unknown
  materials?: unknown
  dimensions?: unknown
  description?: unknown
}

interface LegacyProject {
  id?: unknown
  featuredProducts?: unknown
}

interface LegacyStore {
  id?: unknown
}

interface LegacyProvince {
  id?: unknown
  city?: unknown
}

const workspace = process.cwd()
const products = readLegacyArray<LegacyProduct>(
  path.join(workspace, "app.js"),
  "PRODUCTS",
)
const projects = readLegacyArray<LegacyProject>(
  path.join(workspace, "app.js"),
  "PROJECTS",
)
const stores = readLegacyArray<LegacyStore>(
  path.join(workspace, "stores.js"),
  "STORES",
)
const provinces = JSON.parse(
  readFileSync(path.join(workspace, "turkey-cities.json"), "utf8"),
) as LegacyProvince[]

describe("audited legacy snapshot contract", () => {
  it("retains the deterministic entity counts that the target seed must consume", () => {
    expect(products).toHaveLength(59)
    expect(projects).toHaveLength(3)
    expect(stores).toHaveLength(12)
    expect(provinces).toHaveLength(81)
  })

  it("has no duplicate product, project, store, or province IDs", () => {
    for (const ids of [
      products.map(({ id }) => id),
      projects.map(({ id }) => id),
      stores.map(({ id }) => id),
      provinces.map(({ id, city }) => id ?? city),
    ]) {
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it("retains every audited required legacy product field", () => {
    const requiredFields: (keyof LegacyProduct)[] = [
      "id",
      "title",
      "subtitle",
      "category",
      "image",
      "gallery",
      "materials",
      "dimensions",
      "description",
    ]

    for (const [index, product] of products.entries()) {
      for (const field of requiredFields) {
        expect(product[field], `PRODUCTS[${index}].${field}`).toBeDefined()
      }
    }
  })

  it("resolves every project featured-product reference", () => {
    const productIds = new Set(products.map(({ id }) => id))

    for (const project of projects) {
      expect(Array.isArray(project.featuredProducts)).toBe(true)
      for (const productId of project.featuredProducts as unknown[]) {
        expect(productIds.has(productId)).toBe(true)
      }
    }
  })

  it("resolves all 79 unique product media paths inside the workspace", () => {
    const mediaPaths = new Set<string>()

    for (const product of products) {
      if (typeof product.image === "string") mediaPaths.add(product.image)
      if (Array.isArray(product.gallery)) {
        product.gallery.forEach((asset) => {
          if (typeof asset === "string") mediaPaths.add(asset)
        })
      }
    }

    expect(mediaPaths).toHaveLength(79)
    for (const mediaPath of mediaPaths) {
      expect(existsSync(path.join(workspace, mediaPath)), mediaPath).toBe(true)
    }
  })
})
