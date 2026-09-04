import { describe, expect, it } from "vitest"
import { WorkerCatalogRepository } from "../lib/catalog/worker-repository"
import { fetchWorkerConfig } from "../lib/catalog/worker-api"
import { readFile } from "fs/promises"

const BASE_URL = "http://localhost:9999"

function mockFetch(
  responses: Array<{ status: number; body: unknown }>,
): typeof global.fetch {
  let index = 0
  return async () => {
    const response = responses[index] ?? { status: 200, body: { data: [] } }
    index += 1
    return new Response(JSON.stringify(response.body), {
      status: response.status,
      headers: { "Content-Type": "application/json" },
    })
  }
}

describe("WorkerCatalogRepository", () => {
  it("maps Worker card payload to Website PublicProduct shape via getCatalogPage", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      {
        status: 200,
        body: {
          data: [
            { id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 },
          ],
          meta: { locale: "en", apiVersion: "v1" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            {
              id: "test-chair",
              title: "Test Chair",
              categoryId: "chairs",
              categoryName: "Chairs",
              description: "A test chair",
              leadTime: "24 hours",
              materials: ["Oak"],
              isNew: true,
              isBestseller: false,
              sortOrder: 1,
            },
          ],
          pagination: { limit: 50, nextCursor: null },
          meta: { locale: "en", apiVersion: "v1" },
        },
      },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const page = await repository.getCatalogPage("en")
      expect(page.products).toHaveLength(1)
      expect(page.products[0]).toMatchObject({
        id: "test-chair",
        title: "Test Chair",
        categoryId: "chairs",
        categoryName: "Chairs",
        description: "A test chair",
        leadTime: "24 hours",
        materials: ["Oak"],
        isNew: true,
        isBestseller: false,
        sortOrder: 1,
      })
    } finally {
      global.fetch = originalFetch
    }
  })

  it("aggregates paginated cards without duplicates", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      {
        status: 200,
        body: {
          data: [
            { id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 },
          ],
          meta: { locale: "en", apiVersion: "v1" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            { id: "p1", title: "P1", categoryId: "chairs", categoryName: "Chairs", description: "", leadTime: "", materials: [], isNew: false, isBestseller: false, sortOrder: 1 },
          ],
          pagination: { limit: 50, nextCursor: "cursor-1" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            { id: "p2", title: "P2", categoryId: "tables", categoryName: "Tables", description: "", leadTime: "", materials: [], isNew: false, isBestseller: false, sortOrder: 2 },
          ],
          pagination: { limit: 50, nextCursor: null },
        },
      },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const page = await repository.getCatalogPage("en")
      expect(page.products).toHaveLength(2)
      expect(page.products.map((p) => p.id)).toEqual(["p1", "p2"])
    } finally {
      global.fetch = originalFetch
    }
  })

  it("aggregates three cursor pages completely", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      {
        status: 200,
        body: {
          data: [
            { id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 },
          ],
          meta: { locale: "en", apiVersion: "v1" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            { id: "p1", title: "P1", categoryId: "chairs", categoryName: "Chairs", description: "", leadTime: "", materials: [], isNew: false, isBestseller: false, sortOrder: 1 },
          ],
          pagination: { limit: 50, nextCursor: "cursor-a" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            { id: "p2", title: "P2", categoryId: "tables", categoryName: "Tables", description: "", leadTime: "", materials: [], isNew: false, isBestseller: false, sortOrder: 2 },
          ],
          pagination: { limit: 50, nextCursor: "cursor-b" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            { id: "p3", title: "P3", categoryId: "beds", categoryName: "Beds", description: "", leadTime: "", materials: [], isNew: false, isBestseller: false, sortOrder: 3 },
          ],
          pagination: { limit: 50, nextCursor: null },
        },
      },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const page = await repository.getCatalogPage("en")
      expect(page.products).toHaveLength(3)
      expect(page.products.map((p) => p.id)).toEqual(["p1", "p2", "p3"])
    } finally {
      global.fetch = originalFetch
    }
  })

  it("stops safely when Worker returns the same cursor repeatedly", async () => {
    const originalFetch = global.fetch
    let fetchCount = 0
    global.fetch = async () => {
      fetchCount += 1
      if (fetchCount === 1) {
        return new Response(
          JSON.stringify({
            data: [
              { id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 },
            ],
            meta: { locale: "en", apiVersion: "v1" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      if (fetchCount <= 3) {
        return new Response(
          JSON.stringify({
            data: [
              {
                id: `p${fetchCount}`,
                title: `P${fetchCount}`,
                categoryId: "chairs",
                categoryName: "Chairs",
                description: "",
                leadTime: "",
                materials: [],
                isNew: false,
                isBestseller: false,
                sortOrder: fetchCount,
              },
            ],
            pagination: { limit: 50, nextCursor: "repeat-cursor" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      throw new Error(`unexpected fetch #${fetchCount}`)
    }

    const repository = new WorkerCatalogRepository(BASE_URL)
    try {
      await repository.getCatalogPage("en")
      throw new Error("expected cursor loop detection to throw")
    } catch (error) {
      expect((error as Error).message).toBe(
        "Worker catalog cards: cursor loop detected",
      )
    } finally {
      global.fetch = originalFetch
    }
  })

  it("stops safely when Worker cycles cursors A -> B -> A", async () => {
    const originalFetch = global.fetch
    let fetchCount = 0
    global.fetch = async () => {
      fetchCount += 1
      if (fetchCount === 1) {
        return new Response(
          JSON.stringify({
            data: [
              { id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 },
            ],
            meta: { locale: "en", apiVersion: "v1" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      if (fetchCount === 2) {
        return new Response(
          JSON.stringify({
            data: [
              {
                id: "p1",
                title: "P1",
                categoryId: "chairs",
                categoryName: "Chairs",
                description: "",
                leadTime: "",
                materials: [],
                isNew: false,
                isBestseller: false,
                sortOrder: 1,
              },
            ],
            pagination: { limit: 50, nextCursor: "cursor-a" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      if (fetchCount === 3) {
        return new Response(
          JSON.stringify({
            data: [
              {
                id: "p2",
                title: "P2",
                categoryId: "tables",
                categoryName: "Tables",
                description: "",
                leadTime: "",
                materials: [],
                isNew: false,
                isBestseller: false,
                sortOrder: 2,
              },
            ],
            pagination: { limit: 50, nextCursor: "cursor-b" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      if (fetchCount === 4) {
        return new Response(
          JSON.stringify({
            data: [
              {
                id: "p3",
                title: "P3",
                categoryId: "beds",
                categoryName: "Beds",
                description: "",
                leadTime: "",
                materials: [],
                isNew: false,
                isBestseller: false,
                sortOrder: 3,
              },
            ],
            pagination: { limit: 50, nextCursor: "cursor-a" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      throw new Error(`unexpected fetch #${fetchCount}`)
    }

    const repository = new WorkerCatalogRepository(BASE_URL)
    try {
      await repository.getCatalogPage("en")
      throw new Error("expected cursor loop detection to throw")
    } catch (error) {
      expect((error as Error).message).toBe(
        "Worker catalog cards: cursor loop detected",
      )
    } finally {
      global.fetch = originalFetch
    }
  })

  it("requests categories from Worker with exact locale and fields", async () => {
    const originalFetch = global.fetch
    let categoriesUrl = ""
    global.fetch = async (url) => {
      const requestUrl = String(url)
      if (requestUrl.includes("/v1/catalog/categories")) {
        categoriesUrl = requestUrl
      }
      if (requestUrl.includes("/v1/catalog/categories")) {
        return new Response(
          JSON.stringify({
            data: [
              { id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 },
            ],
            meta: { locale: "tr", apiVersion: "v1" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      return new Response(
        JSON.stringify({
          data: [],
          pagination: { limit: 50, nextCursor: null },
          meta: { locale: "tr", apiVersion: "v1" },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      )
    }

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const page = await repository.getCatalogPage("tr")
      expect(categoriesUrl).toContain("/v1/catalog/categories?locale=tr")
      expect(page.categories).toEqual([
        { id: "chairs", isActive: true, name: "Chairs", parentId: null, sortOrder: 4 },
      ])
    } finally {
      global.fetch = originalFetch
    }
  })

  it("maps product detail dimensions and leadTime from Worker payload", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      {
        status: 200,
        body: {
          data: {
            id: "dolap-asli",
            title: "Dolap ASLI",
            subtitle: "Subtitle",
            description: "Description",
            categoryId: "wardrobes",
            dimensions: { width: "W", height: "H", depth: "D" },
            leadTime: { hours: 24, text: "24 Saat" },
            materials: ["MDF"],
            gallery: [],
            isNew: false,
            isBestseller: true,
            sortOrder: 10,
          },
          meta: { locale: "tr", apiVersion: "v1" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            { id: "wardrobes", name: "Dolablar", parentId: "youth-room", sortOrder: 9 },
          ],
          meta: { locale: "tr", apiVersion: "v1" },
        },
      },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const product = await repository.getProduct("dolap-asli", "tr")
      expect(product).toMatchObject({
        id: "dolap-asli",
        title: "Dolap ASLI",
        categoryId: "wardrobes",
        width: "W",
        height: "H",
        depth: "D",
        leadTime: "24 Saat",
        materials: ["MDF"],
        isBestseller: true,
        sortOrder: 10,
      })
    } finally {
      global.fetch = originalFetch
    }
  })

  it("preserves local image bridge by product id", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      {
        status: 200,
        body: {
          data: {
            id: "yemek-sandalye-asil",
            title: "ASIL Sandalye",
            subtitle: "",
            description: "",
            categoryId: "chairs",
            dimensions: { width: "", height: "", depth: "" },
            leadTime: { hours: 24, text: "24 Saat" },
            materials: [],
            gallery: [],
            isNew: true,
            isBestseller: true,
            sortOrder: 45,
          },
          meta: { locale: "tr", apiVersion: "v1" },
        },
      },
      {
        status: 200,
        body: {
          data: [
            { id: "chairs", name: "Sandalyeler", parentId: "dining-room", sortOrder: 4 },
          ],
          meta: { locale: "tr", apiVersion: "v1" },
        },
      },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const product = await repository.getProduct("yemek-sandalye-asil", "tr")
      expect(product?.images.length).toBeGreaterThan(0)
      expect(product?.images.every((img) => img.src !== null)).toBe(true)
    } finally {
      global.fetch = originalFetch
    }
  })

  it("fetches Worker config for WhatsApp E.164 with exact locale", async () => {
    const originalFetch = global.fetch
    let configUrl = ""
    global.fetch = async (url) => {
      const requestUrl = String(url)
      if (requestUrl.includes("/v1/config")) {
        configUrl = requestUrl
      }
      return new Response(
        JSON.stringify({
          data: {
            appName: "ŞEHZADE MOBİLYA",
            releaseModel: "production",
            quoteRequestLabel: "Teklif Talebi",
            whatsapp: { e164: "+905525795151", display: "+90 552 579 51 51" },
            defaultLocale: "tr",
            locales: [
              { code: "tr", direction: "ltr" },
              { code: "en", direction: "ltr" },
              { code: "ar", direction: "rtl" },
            ],
            mediaOrigin: "https://api.sehzademobilya.com.tr/media/products",
          },
          meta: { locale: "tr", apiVersion: "v1" },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      )
    }

    try {
      const config = await fetchWorkerConfig("tr")
      expect(config.whatsapp.e164).toBe("+905525795151")
      expect(configUrl).toContain("/v1/config?locale=tr")
    } finally {
      global.fetch = originalFetch
    }
  })

  it("returns empty products for empty catalog without crashing", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      {
        status: 200,
        body: {
          data: [],
          meta: { locale: "en", apiVersion: "v1" },
        },
      },
      {
        status: 200,
        body: {
          data: [],
          pagination: { limit: 50, nextCursor: null },
          meta: { locale: "en", apiVersion: "v1" },
        },
      },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const page = await repository.getCatalogPage("en")
      expect(page.products).toEqual([])
      expect(page.categories).toEqual([])
    } finally {
      global.fetch = originalFetch
    }
  })

  it("returns null for unknown product detail", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      { status: 404, body: { error: { code: "PRODUCT_NOT_FOUND" } } },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      const product = await repository.getProduct("unknown", "en")
      expect(product).toBeNull()
    } finally {
      global.fetch = originalFetch
    }
  })

  it("throws safe error on non-404 Worker errors without exposing internals", async () => {
    const originalFetch = global.fetch
    global.fetch = mockFetch([
      { status: 500, body: { error: { code: "INTERNAL" } } },
    ])

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      await expect(repository.getProduct("test", "en")).rejects.toThrow(
        "Worker catalog detail failed: 500",
      )
    } finally {
      global.fetch = originalFetch
    }
  })

  it("requests Worker cards with exact TR locale", async () => {
    const originalFetch = global.fetch
    let cardsUrl = ""
    global.fetch = async (url) => {
      const requestUrl = String(url)
      if (requestUrl.includes("/v1/catalog/cards")) {
        cardsUrl = requestUrl
      }
      if (requestUrl.includes("/v1/catalog/categories")) {
        return new Response(
          JSON.stringify({
            data: [{ id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 }],
            meta: { locale: "tr", apiVersion: "v1" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      return new Response(
        JSON.stringify({
          data: [],
          pagination: { limit: 50, nextCursor: null },
          meta: { locale: "tr", apiVersion: "v1" },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      )
    }

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      await repository.getCatalogPage("tr")
      expect(cardsUrl).toContain("/v1/catalog/cards?locale=tr")
    } finally {
      global.fetch = originalFetch
    }
  })

  it("requests Worker cards with exact EN locale", async () => {
    const originalFetch = global.fetch
    let cardsUrl = ""
    global.fetch = async (url) => {
      const requestUrl = String(url)
      if (requestUrl.includes("/v1/catalog/cards")) {
        cardsUrl = requestUrl
      }
      if (requestUrl.includes("/v1/catalog/categories")) {
        return new Response(
          JSON.stringify({
            data: [{ id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 }],
            meta: { locale: "en", apiVersion: "v1" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      return new Response(
        JSON.stringify({
          data: [],
          pagination: { limit: 50, nextCursor: null },
          meta: { locale: "en", apiVersion: "v1" },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      )
    }

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      await repository.getCatalogPage("en")
      expect(cardsUrl).toContain("/v1/catalog/cards?locale=en")
    } finally {
      global.fetch = originalFetch
    }
  })

  it("requests Worker cards with exact AR locale", async () => {
    const originalFetch = global.fetch
    let cardsUrl = ""
    global.fetch = async (url) => {
      const requestUrl = String(url)
      if (requestUrl.includes("/v1/catalog/cards")) {
        cardsUrl = requestUrl
      }
      if (requestUrl.includes("/v1/catalog/categories")) {
        return new Response(
          JSON.stringify({
            data: [{ id: "chairs", name: "Chairs", parentId: null, sortOrder: 4 }],
            meta: { locale: "ar", apiVersion: "v1" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        )
      }
      return new Response(
        JSON.stringify({
          data: [],
          pagination: { limit: 50, nextCursor: null },
          meta: { locale: "ar", apiVersion: "v1" },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      )
    }

    try {
      const repository = new WorkerCatalogRepository(BASE_URL)
      await repository.getCatalogPage("ar")
      expect(cardsUrl).toContain("/v1/catalog/cards?locale=ar")
    } finally {
      global.fetch = originalFetch
    }
  })

  it("does not expose hardcoded WhatsApp fallback in production pages", async () => {
    const layoutSource = await readFile(
      "C:/Users/cinar/Desktop/-ehzade-visual/app/layout.tsx",
      "utf8",
    )
    const productPageSource = await readFile(
      "C:/Users/cinar/Desktop/-ehzade-visual/app/products/[id]/page.tsx",
      "utf8",
    )
    const productsPageSource = await readFile(
      "C:/Users/cinar/Desktop/-ehzade-visual/app/products/page.tsx",
      "utf8",
    )
    const siteFooterSource = await readFile(
      "C:/Users/cinar/Desktop/-ehzade-visual/components/layout/site-footer.tsx",
      "utf8",
    )
    expect(layoutSource).not.toContain("DEFAULT_WHATSAPP_E164")
    expect(layoutSource).not.toContain('"+905525795151"')
    expect(productPageSource).not.toContain("DEFAULT_WHATSAPP_E164")
    expect(productPageSource).not.toContain('"+905525795151"')
    expect(productsPageSource).not.toContain("DEFAULT_WHATSAPP_E164")
    expect(productsPageSource).not.toContain('"+905525795151"')
    expect(siteFooterSource).not.toContain("DEFAULT_WHATSAPP_E164")
    expect(siteFooterSource).not.toContain('"+905525795151"')
    expect(siteFooterSource).not.toContain(
      "https://api.whatsapp.com/send?phone=905525795151",
    )
  })
})
