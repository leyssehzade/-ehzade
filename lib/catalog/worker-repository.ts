import { localCatalogSeed } from "./local-seed"
import { resolveLocalMediaAsset } from "@/lib/media/local-assets"
import type { SupportedLocale } from "@/lib/domain/search"
import type {
  CatalogRepository,
  PublicCategory,
  PublicProduct,
  PublicProductImage,
  PublicCatalogPage,
  PublicSearchProduct,
} from "./repository"
import { resolveCategoryDescendantIds } from "@/lib/domain/catalog"
import { getWorkerApiUrl, workerFetch } from "./worker-api"

interface WorkerCategory {
  id: string
  name: string
  parentId: string | null
  sortOrder: number
}

interface WorkerCardProduct {
  id: string
  title: string
  categoryId: string
  categoryName: string
  description: string
  leadTime: string
  materials: string[]
  isNew: boolean
  isBestseller: boolean
  sortOrder: number
}

interface WorkerDetailProduct {
  id: string
  title: string
  subtitle: string
  description: string
  categoryId: string
  dimensions: { width: string; height: string; depth: string }
  leadTime: { hours: number | null; text: string }
  materials: string[]
  gallery: Array<{
    url: string
    alt: string
    order: number
    role: string
    width: number
    height: number
  }>
  isNew: boolean
  isBestseller: boolean
  sortOrder: number
}

function resolveLocalImages(
  productId: string,
  locale: SupportedLocale,
): PublicProductImage[] {
  return localCatalogSeed.productImages
    .filter((row) => row.productId === productId)
    .sort((left, right) => left.position - right.position)
    .map((row) => {
      const asset = localCatalogSeed.mediaAssets.find(
        (candidate) => candidate.id === row.assetId,
      )
      const translation = localCatalogSeed.mediaAssetTranslations.find(
        (candidate) => candidate.assetId === row.assetId && candidate.locale === locale,
      )
      const localAsset =
        asset && typeof asset.sourcePath === "string"
          ? resolveLocalMediaAsset(asset.sourcePath)
          : null
      const src =
        typeof localAsset === "string" ? localAsset : (localAsset?.src ?? null)

      return {
        alt: translation?.altText ?? "",
        assetId: row.assetId,
        height:
          typeof localAsset === "string"
            ? (asset?.height ?? 1)
            : (localAsset?.height ?? asset?.height ?? 1),
        position: row.position,
        role: row.role === "main" ? "main" : "gallery",
        src,
        width:
          typeof localAsset === "string"
            ? (asset?.width ?? 1)
            : (localAsset?.width ?? asset?.width ?? 1),
      }
    })
}

export class WorkerCatalogRepository implements CatalogRepository {
  private readonly baseUrl: string

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl ?? getWorkerApiUrl()
  }

  private categoriesCache = new Map<SupportedLocale, PublicCategory[]>()
  private cardsCache = new Map<string, PublicProduct[]>()

  async getCatalogPage(
    locale: SupportedLocale,
    categoryQuery?: string,
  ): Promise<PublicCatalogPage> {
    const categories = await this.fetchCategories(locale)
    const products = await this.fetchAllCards(locale)

    let activeCategoryId: string | null = null
    let activeCategoryName: string | null = null
    let unknownCategory: string | null = null
    let filteredProducts = products

    if (categoryQuery && categoryQuery !== "All") {
      const normalizedQuery = categoryQuery.trim().toLocaleLowerCase("tr-TR")
      const category = categories.find((candidate) => {
        if (candidate.id.toLocaleLowerCase("tr-TR") === normalizedQuery) {
          return true
        }
        return candidate.name.toLocaleLowerCase("tr-TR") === normalizedQuery
      })

      if (category) {
        activeCategoryId = category.id
        activeCategoryName = category.name
        const descendantIds = new Set(
          resolveCategoryDescendantIds(categories, category.id),
        )
        filteredProducts = products.filter((product) =>
          descendantIds.has(product.categoryId),
        )
      } else {
        unknownCategory = categoryQuery
        filteredProducts = []
      }
    }

    return {
      activeCategoryId,
      activeCategoryName,
      categories,
      products: filteredProducts,
      unknownCategory,
    }
  }

  async getProduct(
    id: string,
    locale: SupportedLocale,
  ): Promise<PublicProduct | null> {
    const response = await workerFetch(
      `/v1/catalog/products/${encodeURIComponent(id)}?locale=${locale}`,
    )

    if (response.status === 404) {
      return null
    }

    if (!response.ok) {
      throw new Error(`Worker catalog detail failed: ${response.status}`)
    }

    const body = (await response.json()) as {
      data: WorkerDetailProduct
    }
    const data = body.data
    const categoryName = await this.getCategoryName(data.categoryId, locale)
    const images = resolveLocalImages(id, locale)

    return {
      id: data.id,
      categoryId: data.categoryId,
      categoryName,
      depth: data.dimensions.depth,
      description: data.description,
      height: data.dimensions.height,
      images,
      isBestseller: data.isBestseller,
      isNew: data.isNew,
      leadTime: data.leadTime.text,
      materialIds: [],
      materials: data.materials,
      sortOrder: data.sortOrder,
      subtitle: data.subtitle,
      title: data.title,
      width: data.dimensions.width,
    }
  }

  async getRelatedProducts(
    id: string,
    locale: SupportedLocale,
    limit = 4,
  ): Promise<PublicProduct[]> {
    const products = await this.fetchAllCards(locale)
    const current = products.find((product) => product.id === id)

    if (!current) {
      return []
    }

    const firstMaterialId = current.materials[0]

    return products
      .filter((candidate) => {
        if (candidate.id === current.id) {
          return false
        }

        return (
          candidate.categoryId === current.categoryId ||
          (firstMaterialId !== undefined &&
            candidate.materials[0] === firstMaterialId)
        )
      })
      .slice(0, limit)
  }

  async getSearchProducts(): Promise<PublicSearchProduct[]> {
    const [trCards, enCards, arCards] = await Promise.all([
      this.fetchAllCards("tr"),
      this.fetchAllCards("en"),
      this.fetchAllCards("ar"),
    ])

    const byId = new Map<
      string,
      { tr: PublicProduct; en: PublicProduct; ar: PublicProduct }
    >()

    for (const card of trCards) {
      byId.set(card.id, { tr: card, en: null!, ar: null! })
    }
    for (const card of enCards) {
      const entry = byId.get(card.id)
      if (entry) {
        entry.en = card
      }
    }
    for (const card of arCards) {
      const entry = byId.get(card.id)
      if (entry) {
        entry.ar = card
      }
    }

    return Array.from(byId.values()).map((entry) => {
      const translations: PublicSearchProduct["translations"] = {}
      const leadTime: PublicSearchProduct["leadTime"] = {}

      for (const [locale, product] of [
        ["tr", entry.tr],
        ["en", entry.en],
        ["ar", entry.ar],
      ] as const) {
        if (product) {
          translations[locale] = {
            title: product.title,
            category: product.categoryName,
            materials: product.materials,
          }
          leadTime[locale] = product.leadTime
        }
      }

      const image = resolveLocalImages(entry.tr.id, "tr")[0]

      return {
        id: entry.tr.id,
        imageAlt: image?.alt ?? "",
        imageSrc: image?.src ?? null,
        leadTime,
        translations,
      }
    })
  }

  private async fetchCategories(locale: SupportedLocale): Promise<PublicCategory[]> {
    if (this.categoriesCache.has(locale)) {
      return this.categoriesCache.get(locale)!
    }

    const response = await workerFetch(`/v1/catalog/categories?locale=${locale}`)
    if (!response.ok) {
      throw new Error(`Worker categories failed: ${response.status}`)
    }

    const body = (await response.json()) as {
      data: WorkerCategory[]
    }
    const categories: PublicCategory[] = body.data.map((category) => ({
      id: category.id,
      isActive: true,
      name: category.name,
      parentId: category.parentId,
      sortOrder: category.sortOrder,
    }))

    this.categoriesCache.set(locale, categories)
    return categories
  }

  private async fetchAllCards(locale: SupportedLocale): Promise<PublicProduct[]> {
    const cacheKey = `cards:${locale}`
    if (this.cardsCache.has(cacheKey)) {
      return this.cardsCache.get(cacheKey)!
    }

    const products: PublicProduct[] = []
    let cursor: string | null = null
    let hasMore = true
    const seenCursors = new Set<string>()

    while (hasMore) {
      const params = new URLSearchParams({
        locale,
        limit: "50",
        sort: "default",
      })
      if (cursor) {
        params.set("cursor", cursor)
      }

      const response = await workerFetch(`/v1/catalog/cards?${params}`)
      if (!response.ok) {
        throw new Error(`Worker cards failed: ${response.status}`)
      }

      const body = (await response.json()) as {
        data: WorkerCardProduct[]
        pagination: { nextCursor: string | null }
      }

      for (const card of body.data) {
        products.push(this.mapCardToProduct(card, locale))
      }

      cursor = body.pagination.nextCursor ?? null
      if (cursor && seenCursors.has(cursor)) {
        throw new Error("Worker catalog cards: cursor loop detected")
      }
      if (cursor) {
        seenCursors.add(cursor)
      }
      hasMore = cursor !== null
    }

    this.cardsCache.set(cacheKey, products)
    return products
  }

  private mapCardToProduct(
    card: WorkerCardProduct,
    locale: SupportedLocale,
  ): PublicProduct {
    const images = resolveLocalImages(card.id, locale)
    return {
      id: card.id,
      categoryId: card.categoryId,
      categoryName: card.categoryName,
      depth: "",
      description: card.description,
      height: "",
      images,
      isBestseller: card.isBestseller,
      isNew: card.isNew,
      leadTime: card.leadTime,
      materialIds: [],
      materials: card.materials,
      sortOrder: card.sortOrder,
      subtitle: "",
      title: card.title,
      width: "",
    }
  }

  private async getCategoryName(
    categoryId: string,
    locale: SupportedLocale,
  ): Promise<string> {
    const categories = await this.fetchCategories(locale)
    return categories.find((category) => category.id === categoryId)?.name ??
      categoryId
  }
}
