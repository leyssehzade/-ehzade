import type { Metadata } from "next"

import { CategoryNavigation } from "@/components/products/category-navigation"
import { ProductGrid } from "@/components/products/product-grid"
import { Container } from "@/components/shared/container"
import { getRequestLocale } from "@/i18n/config"
import { getMessages } from "@/i18n/get-messages"
import { getPublicCatalogRepository } from "@/lib/catalog/repository"
import { isWorkerApiConfigured } from "@/lib/catalog/worker-api"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: getMessages(locale).products.heading }
}

interface ProductsPageProps {
  searchParams: Promise<{
    cat?: string | string[]
  }>
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const { cat } = await searchParams
  const categoryQuery = Array.isArray(cat) ? cat[0] : cat
  const repository = getPublicCatalogRepository()
  const catalog = await repository.getCatalogPage(locale, categoryQuery)
  const heading = catalog.activeCategoryName ?? messages.products.heading

  const configPromise = isWorkerApiConfigured()
    ? import("@/lib/catalog/worker-api").then((m) =>
        m.fetchWorkerConfig(locale),
      )
    : Promise.resolve(null)
  const config = await configPromise
  const whatsappE164 = config?.whatsapp.e164 ?? null

  return (
    <main
      id="main-content"
      className="min-h-screen pt-24 pb-14 sm:pt-32 sm:pb-22"
    >
      <Container>
        <div className="grid items-start gap-0 sm:gap-8 md:grid-cols-[13.5rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
          <CategoryNavigation
            categories={catalog.categories}
            activeCategoryId={catalog.activeCategoryId}
            labels={{
              all: messages.products.sidebar.all,
              mobileHeader: messages.products.mobile.header,
              mobileToggle: messages.products.mobile.toggle,
              sidebarTitle: messages.products.sidebarTitle,
            }}
          />

          <section className="min-w-0" aria-labelledby="catalog-heading">
            <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-border pb-4 sm:mb-6">
              <h1
                id="catalog-heading"
                className="font-serif text-3xl font-semibold text-primary sm:text-4xl"
              >
                {heading}
              </h1>
              <p
                className="shrink-0 text-xs text-muted-foreground sm:text-sm"
                aria-live="polite"
              >
                {catalog.products.length}
                {messages.products.count}
              </p>
            </div>

            <ProductGrid
              products={catalog.products}
              locale={locale}
              emptyMessage={messages.products.noResults}
              whatsappE164={whatsappE164}
              labels={{
                bestseller: messages.products.bestseller,
                detail: messages.products.detail,
                new: messages.products.new,
                order: messages.products.order,
              }}
            />
          </section>
        </div>
      </Container>
    </main>
  )
}
