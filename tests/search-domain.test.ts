import { describe, expect, it } from "vitest"

import {
  normalizeTurkishDiacritics,
  searchLocalizedProducts,
} from "../lib/domain/search"

const products = [
  {
    id: "table",
    translations: {
      tr: {
        title: "ZENİT Yemek Masası",
        category: "Yemek Masaları",
        materials: ["Masif Meşe"],
      },
      en: {
        title: "ZENITH Dining Table",
        category: "Dining Tables",
        materials: ["Solid Oak"],
      },
      ar: {
        title: "طاولة طعام زينيت",
        category: "طاولات الطعام",
        materials: ["بلوط مصمت"],
      },
    },
  },
  {
    id: "chair",
    translations: {
      tr: {
        title: "ASİL Sandalye",
        category: "Sandalyeler",
        materials: ["Kayın"],
      },
      en: {
        title: "ASİL Chair",
        category: "Chairs",
        materials: ["Beech"],
      },
      ar: {
        title: "كرسي أسيل",
        category: "كراسي",
        materials: ["زان"],
      },
    },
  },
]

describe("Turkish diacritic normalization", () => {
  it.each([
    ["ÇĞIİÖŞÜ", "cgiiosu"],
    ["Şifonyer", "sifonyer"],
    ["Genç Odası", "genc odasi"],
    ["  MİLAS  ", "milas"],
  ])("normalizes %s to %s", (input, expected) => {
    expect(normalizeTurkishDiacritics(input)).toBe(expected)
  })
})

describe("localized search-domain logic", () => {
  it("matches title, category, or material in the active locale", () => {
    expect(searchLocalizedProducts(products, "mese", "tr")).toEqual([
      products[0],
    ])
    expect(searchLocalizedProducts(products, "dining", "en")).toEqual([
      products[0],
    ])
    expect(searchLocalizedProducts(products, "زان", "ar")).toEqual([
      products[1],
    ])
  })

  it("does not search a different locale when the active translation exists", () => {
    expect(searchLocalizedProducts(products, "sandalye", "en")).toEqual([])
  })

  it("returns no results for an empty query", () => {
    expect(searchLocalizedProducts(products, "   ", "tr")).toEqual([])
  })
})
