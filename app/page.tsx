import type { Metadata } from "next"

import { HeroSlider } from "@/components/home/hero-slider"
import { CatalogCarousel } from "@/components/home/catalog-carousel"
import { AboutScrollReveal } from "@/components/home/about-scroll-reveal"
import ProductSlider from "@/components/ProductSlider"
import { Container } from "@/components/shared/container"
import { getRequestLocale } from "@/i18n/config"
import { getMessages } from "@/i18n/get-messages"
import { getPublicCatalogRepository } from "@/lib/catalog/repository"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: getMessages(locale).siteName }
}

export default async function HomePage() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const catalog = await getPublicCatalogRepository().getCatalogPage(locale)
  const featuredProducts = catalog.products
    .map((product) => {
      const image = product.images.find(
        (candidate) => candidate.role === "main",
      )
      return image?.src
        ? {
            id: product.id,
            image: image.src,
            title: product.title,
            price: product.leadTime,
            href: `/products/${product.id}`,
          }
        : null
    })
    .filter(
      (product): product is NonNullable<typeof product> => product !== null,
    )
    .slice(0, 10)

  return (
    <main id="main-content">
      <HeroSlider
        locale={locale}
        labels={{
          title: messages.home.hero.title,
          subtitle: messages.home.hero.subtitle,
          ctaPrimary: messages.home.hero.ctaPrimary,
          ctaSecondary: messages.home.hero.ctaSecondary,
        }}
      />

      {featuredProducts.length > 0 ? (
        <section
          className="overflow-hidden py-12 sm:py-16 lg:py-20"
          aria-labelledby="featured-products-heading"
        >
          <Container>
            <div className="mb-3 text-center sm:mb-5">
              <h2
                id="featured-products-heading"
                className="font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl"
              >
                {messages.products.heading}
              </h2>
              <div
                className="mx-auto mt-4 h-px w-16 bg-accent"
                aria-hidden="true"
              />
            </div>
            <ProductSlider products={featuredProducts} />
          </Container>
        </section>
      ) : null}

      <div
        className="flex h-10 items-center justify-center gap-5 bg-card sm:h-12"
        aria-hidden="true"
      >
        <span className="h-px w-[min(26vw,25rem)] bg-linear-to-r from-transparent to-accent/60" />
        <span className="size-2.5 rotate-45 bg-accent shadow-[0_0_0_5px_rgb(200_157_103/.14)]" />
        <span className="h-px w-[min(26vw,25rem)] bg-linear-to-l from-transparent to-accent/60" />
      </div>

      <CatalogCarousel
        title={messages.home.catalogs.title}
        subtitle={messages.home.catalogs.subtitle}
      />

      <AboutScrollReveal
        title={messages.home.about.title}
        paragraphs={[
          messages.home.about.p1,
          messages.home.about.p2,
          messages.home.about.p3,
        ]}
      />
    </main>
  )
}
