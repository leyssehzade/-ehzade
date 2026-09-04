import { PackageOpen } from "lucide-react"

import { ProductCard, type ProductCardLabels } from "./product-card"
import type { PublicProduct } from "@/lib/catalog/repository"
import type { SupportedLocale } from "@/lib/domain/search"

interface ProductGridProps {
  emptyMessage: string
  labels: ProductCardLabels
  locale: SupportedLocale
  products: PublicProduct[]
  whatsappE164: string | null
}

export function ProductGrid({
  emptyMessage,
  labels,
  locale,
  products,
  whatsappE164,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="col-span-full flex min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card px-6 text-center">
        <PackageOpen
          className="size-8 text-light-foreground"
          aria-hidden="true"
        />
        <p
          className="mt-4 max-w-md text-sm leading-6 text-muted-foreground"
          role="status"
        >
          {emptyMessage}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          labels={labels}
          locale={locale}
          whatsappE164={whatsappE164}
        />
      ))}
    </div>
  )
}
