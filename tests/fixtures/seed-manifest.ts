import type {
  EntityTranslations,
  MediaAssetSeedRecord,
  SeedValidationManifest,
} from "../../lib/validation"

const locales = ["tr", "en", "ar"] as const

function translations(
  create: (locale: (typeof locales)[number]) => Record<string, unknown>,
): EntityTranslations {
  return Object.fromEntries(locales.map((locale) => [locale, create(locale)]))
}

export function createValidSeedManifest(): SeedValidationManifest {
  const products = Array.from({ length: 59 }, (_, index) => {
    const number = index + 1

    return {
      id: `product-${number}`,
      categoryId: "category-root",
      materialIds: ["material-oak"],
      sortOrder: index,
      translations: translations((locale) => ({
        title: `${locale} product ${number}`,
        subtitle: `${locale} subtitle ${number}`,
        description: `${locale} description ${number}`,
        widthText: "100 cm",
        heightText: "80 cm",
        depthText: "60 cm",
        leadTimeText: `${locale} 24`,
      })),
      images: [
        {
          assetId: `product-${number}-main`,
          role: "main",
          position: 0,
        },
      ],
    }
  })

  const projects = Array.from({ length: 3 }, (_, index) => {
    const number = index + 1

    return {
      id: `project-${number}`,
      sortOrder: index,
      translations: translations((locale) => ({
        title: `${locale} project ${number}`,
        category: `${locale} category`,
        location: `${locale} location`,
        scope: `${locale} scope`,
        client: `${locale} client`,
        architect: `${locale} architect`,
        description: `${locale} project description`,
      })),
      images: [
        {
          assetId: `project-${number}-hero`,
          role: "hero",
          position: 0,
        },
      ],
      featuredProducts: [
        {
          productId: `product-${number}`,
          position: 0,
        },
      ],
    }
  })

  const mediaAssets: MediaAssetSeedRecord[] = [
    ...products.map((product, index) => ({
      id: product.images[0]?.assetId ?? `missing-product-media-${index}`,
      sortOrder: index,
      translations: translations((locale) => ({
        altText: `${locale} product image ${index + 1}`,
      })),
    })),
    ...projects.map((project, index) => ({
      id: project.images[0]?.assetId ?? `missing-project-media-${index}`,
      sortOrder: products.length + index,
      translations: translations((locale) => ({
        altText: `${locale} project image ${index + 1}`,
      })),
    })),
  ]

  return {
    locales: [
      { code: "tr", isDefault: true },
      { code: "en", isDefault: false },
      { code: "ar", isDefault: false },
    ],
    categories: [
      {
        id: "category-root",
        parentId: null,
        sortOrder: 0,
        translations: translations((locale) => ({
          name: `${locale} category`,
        })),
      },
    ],
    materials: [
      {
        id: "material-oak",
        sortOrder: 0,
        translations: translations((locale) => ({ name: `${locale} oak` })),
      },
    ],
    products,
    projects,
    stores: Array.from({ length: 12 }, (_, index) => ({
      id: `store-${index + 1}`,
      provinceCode: `province-${index + 1}`,
      cityName: `City ${index + 1}`,
      districtName: `District ${index + 1}`,
      latitude: 39 + index / 100,
      longitude: 32 + index / 100,
      phoneDisplay: "+90 312 000 00 00",
      phoneE164: "+903120000000",
      mobileDisplay: "+90 552 000 00 00",
      mobileE164: "+905520000000",
      sortOrder: index,
      translations: translations((locale) => ({
        name: `${locale} store ${index + 1}`,
        address: `${locale} address ${index + 1}`,
      })),
    })),
    provinces: Array.from({ length: 81 }, (_, index) => ({
      code: `province-${index + 1}`,
      name: `Province ${index + 1}`,
      sortOrder: index,
    })),
    mediaAssets,
    publicPhones: [
      {
        id: "primary-whatsapp",
        display: "+90 552 579 51 51",
        e164: "+905525795151",
      },
    ],
  }
}
