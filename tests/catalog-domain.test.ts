import { describe, expect, it } from "vitest"

import {
  resolveCategoryDescendantIds,
  selectRelatedProducts,
} from "../lib/domain/catalog"

describe("category descendant resolution", () => {
  const categories = [
    { id: "root", parentId: null, sortOrder: 0 },
    { id: "dining", parentId: "root", sortOrder: 2 },
    { id: "youth", parentId: "root", sortOrder: 1 },
    { id: "wardrobes", parentId: "youth", sortOrder: 3 },
    { id: "chairs", parentId: "dining", sortOrder: 4 },
  ]

  it("includes the selected category and every nested descendant", () => {
    expect(resolveCategoryDescendantIds(categories, "root")).toEqual([
      "root",
      "youth",
      "dining",
      "wardrobes",
      "chairs",
    ])
    expect(resolveCategoryDescendantIds(categories, "youth")).toEqual([
      "youth",
      "wardrobes",
    ])
  })

  it("returns an empty list for an unknown category", () => {
    expect(resolveCategoryDescendantIds(categories, "unknown")).toEqual([])
  })

  it("terminates safely when invalid input contains a cycle", () => {
    expect(
      resolveCategoryDescendantIds(
        [
          { id: "one", parentId: "two" },
          { id: "two", parentId: "one" },
        ],
        "one",
      ),
    ).toEqual(["one", "two"])
  })
})

describe("related-product selection", () => {
  const products = [
    {
      id: "current",
      categoryId: "tables",
      materialIds: ["oak"],
      sortOrder: 10,
    },
    {
      id: "same-material",
      categoryId: "chairs",
      materialIds: ["oak"],
      sortOrder: 2,
    },
    {
      id: "same-category",
      categoryId: "tables",
      materialIds: ["walnut"],
      sortOrder: 1,
    },
    {
      id: "different",
      categoryId: "chairs",
      materialIds: ["metal"],
      sortOrder: 0,
    },
    {
      id: "second-material-only",
      categoryId: "chairs",
      materialIds: ["metal", "oak"],
      sortOrder: 3,
    },
  ]

  it("matches exact category or first material in database sort order", () => {
    expect(
      selectRelatedProducts(products, "current").map(({ id }) => id),
    ).toEqual(["same-category", "same-material"])
  })

  it("honors limits and returns no products for an unknown ID", () => {
    expect(selectRelatedProducts(products, "current", 1)).toHaveLength(1)
    expect(selectRelatedProducts(products, "unknown")).toEqual([])
  })
})
