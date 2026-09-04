import { describe, expect, it } from "vitest"

import { getLocaleDirection, isSupportedLocale } from "../i18n/locale"
import { getPublicCatalogRepository } from "../lib/catalog/repository"
import { isActivePublicProductId } from "../lib/catalog/public-product-ids"

const repository = getPublicCatalogRepository()

describe("public UI catalog adapter", () => {
  it("renders the active locale from normalized translation rows", async () => {
    expect(await repository.getProduct("genc-takim-asli", "en")).toMatchObject({
      categoryName: "Youth Room Set",
      leadTime: "24 hours",
      title: "ASLI Youth Room Set",
      width: "Modular Set",
    })
    expect(await repository.getProduct("genc-takim-asli", "ar")).toMatchObject({
      categoryName: "طقم غرفة شباب",
      leadTime: "24 ساعة",
      title: "ASLI طقم غرفة شباب",
      width: "مجموعة معيارية",
    })
  })

  it("filters parent categories through the validated descendant tree", async () => {
    const youth = await repository.getCatalogPage("tr", "youth-room")
    const dining = await repository.getCatalogPage("tr", "Yemek Odası")

    expect(youth.products).toHaveLength(40)
    expect(dining.products).toHaveLength(19)
    expect(
      youth.products.every((product) => product.categoryId !== "chairs"),
    ).toBe(true)
  })

  it("preserves deterministic gallery positions and exactly one main image", async () => {
    const product = await repository.getProduct("genc-takim-asli", "en")

    expect(product?.images.map(({ position }) => position)).toEqual([
      0, 1, 2, 3, 4,
    ])
    expect(product?.images.filter(({ role }) => role === "main")).toHaveLength(
      1,
    )
    expect(product?.images[0]).toMatchObject({
      alt: "ASLI Youth Room Set",
      position: 0,
      role: "main",
    })
    expect(product?.images.every(({ src }) => src !== null)).toBe(true)
  })

  it("does not expose suppressed legacy presentation fields", async () => {
    const product = await repository.getProduct("genc-takim-asli", "tr")

    expect(product).not.toHaveProperty("rating")
    expect(product).not.toHaveProperty("reviewsCount")
    expect(product).not.toHaveProperty("inStock")
    expect(product).not.toHaveProperty("weight")
    expect(product).not.toHaveProperty("specs")
    expect(product).not.toHaveProperty("fabrics")
  })

  it("returns empty and 404-ready results for unknown public identifiers", async () => {
    expect(await repository.getProduct("unknown-product", "tr")).toBeNull()
    expect(await repository.getCatalogPage("tr", "unknown-category")).toMatchObject({
      products: [],
      unknownCategory: "unknown-category",
    })
  })

  it("guards dynamic product routes before streaming begins", async () => {
    expect(isActivePublicProductId("genc-takim-asli")).toBe(true)
    expect(isActivePublicProductId("unknown-product")).toBe(false)
  })
})

describe("locale UI contract", () => {
  it("accepts only generated locales and mirrors Arabic", () => {
    expect(isSupportedLocale("tr")).toBe(true)
    expect(isSupportedLocale("en")).toBe(true)
    expect(isSupportedLocale("ar")).toBe(true)
    expect(isSupportedLocale("de")).toBe(false)
    expect(getLocaleDirection("ar")).toBe("rtl")
    expect(getLocaleDirection("tr")).toBe("ltr")
    expect(getLocaleDirection("en")).toBe("ltr")
  })
})
