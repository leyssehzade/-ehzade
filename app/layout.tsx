import type { Metadata } from "next"
import type * as React from "react"

import {
  type SiteHeaderLabels,
  SiteHeader,
} from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getLocaleDirection, getRequestLocale } from "@/i18n/config"
import { getMessages } from "@/i18n/get-messages"
import { getPublicCatalogRepository } from "@/lib/catalog/repository"
import { isWorkerApiConfigured } from "@/lib/catalog/worker-api"

import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "ŞEHZADE",
    template: "%s | ŞEHZADE",
  },
}

const skipLabels = {
  ar: "انتقل إلى المحتوى",
  en: "Skip to content",
  tr: "İçeriğe geç",
} as const

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const repository = getPublicCatalogRepository()
  const catalog = await repository.getCatalogPage(locale)
  const roots = catalog.categories.filter(
    (category) => category.parentId === null,
  )

  const searchProducts = await repository.getSearchProducts()

  const configPromise = isWorkerApiConfigured()
    ? import("@/lib/catalog/worker-api").then((m) =>
        m.fetchWorkerConfig(locale),
      )
    : Promise.resolve(null)
  const config = await configPromise
  const whatsappE164 = config?.whatsapp.e164 ?? null

  const headerLabels: SiteHeaderLabels = {
    logoAlt: messages.header.logoAlt,
    menu: messages.header.menu,
    mobile: {
      bottomHome: messages.home.mobile.bottom.home,
      bottomProducts: messages.home.mobile.bottom.products,
      bottomWhatsapp: messages.home.mobile.bottom.whatsapp,
      categoriesLabel: messages.home.mobile.drawer.categoriesLabel,
    },
    nav: messages.header.nav,
    categories: roots.map((root) => ({
      id: root.id,
      label: root.name,
      items: catalog.categories
        .filter((category) => category.parentId === root.id)
        .map((category) => ({ id: category.id, label: category.name })),
    })),
    search: {
      noResults: messages.products.noResults,
      placeholder: messages.home.searchModal.placeholder,
      title: messages.home.searchModal.title,
    },
    searchTitle: messages.header.searchTitle,
  }

  return (
    <html
      lang={locale}
      dir={getLocaleDirection(locale)}
      suppressHydrationWarning
    >
      <body>
        <a
          href="#main-content"
          className="fixed top-2 start-2 z-[100] -translate-y-20 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          {skipLabels[locale]}
        </a>
        <SiteHeader
          locale={locale}
          labels={headerLabels}
          searchProducts={searchProducts}
          whatsappE164={whatsappE164}
        />
        {children}
        <SiteFooter messages={messages} whatsappE164={whatsappE164} />
      </body>
    </html>
  )
}
