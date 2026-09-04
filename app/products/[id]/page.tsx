import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock3, Layers3, MessageCircle, Ruler } from "lucide-react"

import { ProductGallery } from "@/components/products/product-gallery"
import { ProductGrid } from "@/components/products/product-grid"
import { Container } from "@/components/shared/container"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getRequestLocale } from "@/i18n/config"
import { getMessages } from "@/i18n/get-messages"
import { getPublicCatalogRepository } from "@/lib/catalog/repository"
import { isWorkerApiConfigured } from "@/lib/catalog/worker-api"
import {
  createLocalizedWhatsAppMessage,
  createWhatsAppUrl,
  DEFAULT_WHATSAPP_E164,
} from "@/lib/domain/whatsapp"

interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  const repository = getPublicCatalogRepository()
  const products = await repository.getCatalogPage("tr")
  return products.products.map((product) => ({ id: product.id }))
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const [{ id }, locale] = await Promise.all([params, getRequestLocale()])
  const repository = getPublicCatalogRepository()
  const product = await repository.getProduct(id, locale)

  if (!product) {
    notFound()
  }

  return {
    title: product.title,
    description: product.description,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const [{ id }, locale] = await Promise.all([params, getRequestLocale()])
  const messages = getMessages(locale)
  const repository = getPublicCatalogRepository()
  const product = await repository.getProduct(id, locale)

  if (!product) {
    notFound()
  }

  const relatedProducts = await repository.getRelatedProducts(
    product.id,
    locale,
  )

  const configPromise = isWorkerApiConfigured()
    ? import("@/lib/catalog/worker-api").then((m) =>
        m.fetchWorkerConfig(locale),
      )
    : Promise.resolve(null)
  const config = await configPromise
  const whatsappE164 = config?.whatsapp.e164 ?? DEFAULT_WHATSAPP_E164
  const inquiryUrl = createWhatsAppUrl(
    whatsappE164,
    createLocalizedWhatsAppMessage(product.title, locale),
  )

  return (
    <main
      id="main-content"
      className="min-h-screen pt-24 pb-14 sm:pt-29 sm:pb-24"
    >
      <Container>
        <nav
          className="flex min-h-10 items-center gap-2 overflow-x-auto whitespace-nowrap text-xs text-muted-foreground sm:min-h-12 sm:text-sm"
          aria-label={messages.header.nav.products}
        >
          <Link
            href="/"
            className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {messages.header.nav.home}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/products"
            className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {messages.header.nav.products}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/products?cat=${product.categoryId}`}
            className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {product.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-foreground" aria-current="page">
            {product.title}
          </span>
        </nav>

        <div className="mt-3 grid items-start gap-6 sm:mt-4 sm:gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(24rem,.85fr)] lg:gap-15">
          <ProductGallery images={product.images} />

          <section className="lg:sticky lg:top-27">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">{product.categoryName}</Badge>
              {product.isNew ? <Badge>{messages.products.new}</Badge> : null}
              {product.isBestseller ? (
                <Badge variant="secondary">
                  {messages.products.bestseller}
                </Badge>
              ) : null}
            </div>

            <h1 className="mt-4 font-serif text-3xl leading-tight font-semibold text-primary sm:mt-5 sm:text-5xl">
              {product.title}
            </h1>
            <p className="mt-2 text-base leading-7 text-muted-foreground sm:mt-3">
              {product.subtitle}
            </p>

            <div className="mt-5 flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-secondary sm:mt-7">
              <Clock3 className="size-5 shrink-0" aria-hidden="true" />
              <span>{messages.product.detail.leadTime}</span>
              <strong className="text-foreground">{product.leadTime}</strong>
            </div>

            <section
              className="mt-5 rounded-lg border border-border bg-card p-4 sm:mt-7 sm:p-5"
              aria-labelledby="dimensions-title"
            >
              <h2
                id="dimensions-title"
                className="flex items-center gap-2 text-sm font-semibold text-primary"
              >
                <Ruler className="size-4.5" />
                {messages.product.detail.technicalSpecs}
              </h2>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-center sm:mt-4">
                {[
                  [messages.product.detail.width, product.width],
                  [messages.product.detail.height, product.height],
                  [messages.product.detail.depth, product.depth],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="min-w-0 rounded-md border border-border bg-background px-2 py-3"
                  >
                    <dt className="truncate text-[0.66rem] text-muted-foreground sm:text-xs">
                      {label}
                    </dt>
                    <dd className="mt-1 break-words text-xs font-semibold text-foreground sm:text-sm">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-5 sm:mt-7" aria-labelledby="materials-title">
              <h2
                id="materials-title"
                className="flex items-center gap-2 font-serif text-xl font-semibold text-primary"
              >
                <Layers3 className="size-5" />
                {messages.product.detail.materials}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2 sm:mt-4">
                {product.materials.map((material) => (
                  <li
                    key={material}
                    className="rounded-full border border-border bg-card px-3 py-2 text-xs text-muted-foreground"
                  >
                    {material}
                  </li>
                ))}
              </ul>
            </section>

            <p className="mt-5 border-t border-border pt-5 text-sm leading-7 text-muted-foreground sm:mt-7 sm:pt-6 sm:text-base">
              {product.description}
            </p>

            <Button
              asChild
              size="lg"
              className="mt-6 w-full bg-whatsapp text-white hover:bg-[#1fb659] sm:mt-8 sm:w-auto"
            >
              <a href={inquiryUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-5" />
                {messages.product.detail.whatsappOrder}
              </a>
            </Button>
          </section>
        </div>

        <section
          className="mt-14 border-t border-border pt-10 sm:mt-18 sm:pt-12"
          aria-labelledby="related-products-title"
        >
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-7">
            <h2
              id="related-products-title"
              className="font-serif text-2xl font-semibold text-primary sm:text-4xl"
            >
              {messages.product.detail.relatedProducts}
            </h2>
            <Link
              href="/products"
              className="hidden items-center gap-2 rounded-sm text-sm font-semibold text-primary outline-none hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
            >
              <ArrowLeft className="size-4 rtl:rotate-180" />
              {messages.product.detail.backToAll}
            </Link>
          </div>
          <ProductGrid
            products={relatedProducts}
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
      </Container>
    </main>
  )
}
