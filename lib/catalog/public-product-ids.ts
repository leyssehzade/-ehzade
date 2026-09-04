import { localCatalogSeed } from "./local-seed"

const activeProductIds = new Set(
  localCatalogSeed.products
    .filter((product) => product.isActive)
    .map((product) => product.id),
)

export function isActivePublicProductId(id: string): boolean {
  return activeProductIds.has(id)
}
