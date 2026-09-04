import {
  resolveCategoryDescendantIds,
  selectRelatedProducts,
} from "@/lib/domain/catalog"
import type {
  LocalizedSearchProduct,
  SupportedLocale,
} from "@/lib/domain/search"
import { resolveLocalMediaAsset } from "@/lib/media/local-assets"
import { isWorkerApiConfigured } from "./worker-api"

import { WorkerCatalogRepository } from "./worker-repository"
import { localCatalogSeed as seed } from "./local-seed"

export interface PublicCategory {
  id: string
  isActive: boolean
  name: string
  parentId: string | null
  sortOrder: number
}

export interface PublicProductImage {
  alt: string
  assetId: string
  height: number
  position: number
  role: "gallery" | "main"
  src: string | null
  width: number
}

export interface PublicProduct {
  categoryId: string
  categoryName: string
  depth: string
  description: string
  height: string
  id: string
  images: PublicProductImage[]
  isBestseller: boolean
  isNew: boolean
  leadTime: string
  materialIds: string[]
  materials: string[]
  sortOrder: number
  subtitle: string
  title: string
  width: string
}

export interface PublicCatalogPage {
  activeCategoryId: string | null
  activeCategoryName: string | null
  categories: PublicCategory[]
  products: PublicProduct[]
  unknownCategory: string | null
}

export interface PublicSearchProduct extends LocalizedSearchProduct {
  imageAlt: string
  imageSrc: string | null
  leadTime: Partial<Record<SupportedLocale, string>>
}

export interface CatalogRepository {
  getCatalogPage(
    locale: SupportedLocale,
    categoryQuery?: string,
  ): Promise<PublicCatalogPage>
  getProduct(id: string, locale: SupportedLocale): Promise<PublicProduct | null>
  getRelatedProducts(
    id: string,
    locale: SupportedLocale,
    limit?: number,
  ): Promise<PublicProduct[]>
  getSearchProducts(): Promise<PublicSearchProduct[]>
}

function getCategoryName(categoryId: string, locale: SupportedLocale): string {
  return (
    seed.categoryTranslations.find(
      (row) => row.categoryId === categoryId && row.locale === locale,
    )?.name ?? categoryId
  )
}

function getMaterialName(materialId: string, locale: SupportedLocale): string {
  return (
    seed.materialTranslations.find(
      (row) => row.materialId === materialId && row.locale === locale,
    )?.name ?? materialId
  )
}

function getCategories(locale: SupportedLocale): PublicCategory[] {
  return seed.categories
    .filter((category) => category.isActive)
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((category) => ({
      ...category,
      name: getCategoryName(category.id, locale),
    }))
}

function getProductImages(
  productId: string,
  locale: SupportedLocale,
): PublicProductImage[] {
  return seed.productImages
    .filter((row) => row.productId === productId)
    .sort((left, right) => left.position - right.position)
    .map((row) => {
      const asset = seed.mediaAssets.find(
        (candidate) => candidate.id === row.assetId,
      )
      const alt = seed.mediaAssetTranslations.find(
        (candidate) =>
          candidate.assetId === row.assetId && candidate.locale === locale,
      )?.altText
      const localAsset =
        asset && typeof asset.sourcePath === "string"
          ? resolveLocalMediaAsset(asset.sourcePath)
          : null
      const localSrc =
        typeof localAsset === "string" ? localAsset : (localAsset?.src ?? null)

      return {
        alt: alt ?? "",
        assetId: row.assetId,
        height:
          typeof localAsset === "string"
            ? (asset?.height ?? 1)
            : (localAsset?.height ?? asset?.height ?? 1),
        position: row.position,
        role: row.role === "main" ? "main" : "gallery",
        src: localSrc,
        width:
          typeof localAsset === "string"
            ? (asset?.width ?? 1)
            : (localAsset?.width ?? asset?.width ?? 1),
      }
    })
}

function getProductMaterialIds(productId: string): string[] {
  return seed.productMaterials
    .filter((row) => row.productId === productId)
    .sort((left, right) => left.position - right.position)
    .map((row) => row.materialId)
}

function localizeProduct(
  product: (typeof seed.products)[number],
  locale: SupportedLocale,
): PublicProduct | null {
  const translation = seed.productTranslations.find(
    (row) => row.productId === product.id && row.locale === locale,
  )

  if (!translation) {
    return null
  }

  const materialIds = getProductMaterialIds(product.id)

  return {
    categoryId: product.categoryId,
    categoryName: getCategoryName(product.categoryId, locale),
    depth: translation.depthText,
    description: translation.description,
    height: translation.heightText,
    id: product.id,
    images: getProductImages(product.id, locale),
    isBestseller: product.isBestseller,
    isNew: product.isNew,
    leadTime: translation.leadTimeText,
    materialIds,
    materials: materialIds.map((id) => getMaterialName(id, locale)),
    sortOrder: product.sortOrder,
    subtitle: translation.subtitle,
    title: translation.title,
    width: translation.widthText,
  }
}

function getProducts(locale: SupportedLocale): PublicProduct[] {
  return seed.products
    .filter((product) => product.isActive)
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((product) => localizeProduct(product, locale))
    .filter((product): product is PublicProduct => product !== null)
}

function resolveCategoryId(categoryQuery: string): string | null {
  const normalizedQuery = categoryQuery.trim().toLocaleLowerCase("tr-TR")

  const category = seed.categories.find((candidate) => {
    if (candidate.id.toLocaleLowerCase("tr-TR") === normalizedQuery) {
      return true
    }

    return seed.categoryTranslations.some(
      (translation) =>
        translation.categoryId === candidate.id &&
        translation.name.toLocaleLowerCase("tr-TR") === normalizedQuery,
    )
  })

  return category?.id ?? null
}

const localCatalogRepository: CatalogRepository = {
  async getCatalogPage(locale, categoryQuery) {
    const categories = getCategories(locale)
    const products = getProducts(locale)

    if (!categoryQuery || categoryQuery === "All") {
      return {
        activeCategoryId: null,
        activeCategoryName: null,
        categories,
        products,
        unknownCategory: null,
      }
    }

    const categoryId = resolveCategoryId(categoryQuery)

    if (!categoryId) {
      return {
        activeCategoryId: null,
        activeCategoryName: categoryQuery,
        categories,
        products: [],
        unknownCategory: categoryQuery,
      }
    }

    const descendantIds = new Set(
      resolveCategoryDescendantIds(seed.categories, categoryId),
    )

    return {
      activeCategoryId: categoryId,
      activeCategoryName: getCategoryName(categoryId, locale),
      categories,
      products: products.filter((product) =>
        descendantIds.has(product.categoryId),
      ),
      unknownCategory: null,
    }
  },

  async getProduct(id, locale) {
    const product = seed.products.find(
      (candidate) => candidate.id === id && candidate.isActive,
    )

    return product ? localizeProduct(product, locale) : null
  },

  async getRelatedProducts(id, locale, limit = 4) {
    return selectRelatedProducts(await getProducts(locale), id, limit)
  },

  async getSearchProducts() {
    return seed.products
      .filter((product) => product.isActive)
      .sort((left, right) => left.sortOrder - right.sortOrder)
      .map((product) => {
        const translations: PublicSearchProduct["translations"] = {}
        const leadTime: PublicSearchProduct["leadTime"] = {}

        for (const locale of ["tr", "en", "ar"] as const) {
          const localized = localizeProduct(product, locale)

          if (localized) {
            translations[locale] = {
              category: localized.categoryName,
              materials: localized.materials,
              title: localized.title,
            }
            leadTime[locale] = localized.leadTime
          }
        }

        const image = getProductImages(product.id, "tr")[0]

        return {
          id: product.id,
          imageAlt: image?.alt ?? "",
          imageSrc: image?.src ?? null,
          leadTime,
          translations,
        }
      })
  },
}

/**
 * UI-facing repository boundary. When NEXT_PUBLIC_WORKER_API_URL is set, the
 * Worker-backed repository is used; otherwise the deterministic local adapter
 * is used for tests and offline fallback.
 */
export function getPublicCatalogRepository(): CatalogRepository {
  if (isWorkerApiConfigured()) {
    return new WorkerCatalogRepository()
  }
  return localCatalogRepository
}
