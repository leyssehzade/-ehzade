export interface CategoryNode {
  id: string
  parentId: string | null
  sortOrder?: number
}

export interface CatalogProduct {
  id: string
  categoryId: string
  materialIds: readonly string[]
  sortOrder?: number
}

function orderBySortOrder<T extends { sortOrder?: number }>(
  values: readonly T[],
): T[] {
  return values
    .map((value, index) => ({ value, index }))
    .sort(
      (left, right) =>
        (left.value.sortOrder ?? left.index) -
          (right.value.sortOrder ?? right.index) || left.index - right.index,
    )
    .map(({ value }) => value)
}

/**
 * Resolves a category and all of its descendants in deterministic category
 * sort order. Invalid cycles cannot make the traversal loop forever; the data
 * validator reports those separately.
 */
export function resolveCategoryDescendantIds(
  categories: readonly CategoryNode[],
  rootId: string,
): string[] {
  if (!categories.some((category) => category.id === rootId)) {
    return []
  }

  const orderedCategories = orderBySortOrder(categories)
  const descendants: string[] = []
  const visited = new Set<string>()
  const pending = [rootId]

  while (pending.length > 0) {
    const categoryId = pending.shift()

    if (categoryId === undefined || visited.has(categoryId)) {
      continue
    }

    visited.add(categoryId)
    descendants.push(categoryId)

    for (const category of orderedCategories) {
      if (category.parentId === categoryId && !visited.has(category.id)) {
        pending.push(category.id)
      }
    }
  }

  return descendants
}

/**
 * Keeps audited recommendation behavior: same category OR same first material,
 * excluding the current product, capped after deterministic database ordering.
 */
export function selectRelatedProducts<T extends CatalogProduct>(
  products: readonly T[],
  currentProductId: string,
  limit = 4,
): T[] {
  if (limit <= 0) {
    return []
  }

  const currentProduct = products.find(
    (product) => product.id === currentProductId,
  )

  if (!currentProduct) {
    return []
  }

  const firstMaterialId = currentProduct.materialIds[0]

  return orderBySortOrder(products)
    .filter((candidate) => {
      if (candidate.id === currentProduct.id) {
        return false
      }

      return (
        candidate.categoryId === currentProduct.categoryId ||
        (firstMaterialId !== undefined &&
          candidate.materialIds[0] === firstMaterialId)
      )
    })
    .slice(0, limit)
}
