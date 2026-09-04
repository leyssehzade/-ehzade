"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  ChevronDown,
  Home,
  Menu,
  MessageCircle,
  Search,
  Sofa,
  X,
} from "lucide-react"

import { LocaleSwitcher } from "@/components/i18n/locale-switcher"
import type { SupportedLocale } from "@/lib/domain/search"
import { searchLocalizedProducts } from "@/lib/domain/search"
import type { PublicSearchProduct } from "@/lib/catalog/repository"
import { brandLogo } from "@/lib/media/local-assets"
import { cn } from "@/lib/utils"

interface SiteHeaderLabels {
  logoAlt: string
  menu: string
  mobile: {
    bottomHome: string
    bottomProducts: string
    bottomWhatsapp: string
    categoriesLabel: string
  }
  nav: {
    about: string
    contact: string
    home: string
    products: string
  }
  categories: Array<{
    id: string
    items: Array<{ id: string; label: string }>
    label: string
  }>
  search: {
    noResults: string
    placeholder: string
    title: string
  }
  searchTitle: string
}

interface SiteHeaderProps {
  labels: SiteHeaderLabels
  locale: SupportedLocale
  searchProducts: PublicSearchProduct[]
  whatsappE164: string | null
}

const CATALOG_URL =
  "https://drive.google.com/file/d/17pfNE_z0O2GJWfcDRgI9cZtFGp30CzcU/view?usp=sharing"

export function SiteHeader({
  labels,
  locale,
  searchProducts,
  whatsappE164,
}: SiteHeaderProps) {
  const WHATSAPP_URL = whatsappE164
    ? `https://api.whatsapp.com/send?phone=${whatsappE164.replace(/^\+/, "")}`
    : null
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const navigationKey = `${pathname}?${searchParams.toString()}`
  const [scrolled, setScrolled] = useState(false)
  const [query, setQuery] = useState("")
  const [productsMenuOpen, setProductsMenuOpen] = useState(false)
  const [productsMenuNavigationKey, setProductsMenuNavigationKey] =
    useState(navigationKey)
  const menuDialog = useRef<HTMLDialogElement>(null)
  const productsMenuTrigger = useRef<HTMLAnchorElement>(null)
  const searchDialog = useRef<HTMLDialogElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const productsMenuPointerInside = useRef(false)
  const suppressProductsMenuHover = useRef(false)
  const suppressNextProductsMenuFocus = useRef(false)
  const onHome = pathname === "/"
  const solid = !onHome || scrolled

  // Reset before a changed route or query string can commit an open menu.
  if (productsMenuNavigationKey !== navigationKey) {
    setProductsMenuNavigationKey(navigationKey)
    setProductsMenuOpen(false)
  }

  useEffect(() => {
    function updateHeader() {
      setScrolled(window.scrollY > 30)
    }

    updateHeader()
    window.addEventListener("scroll", updateHeader, { passive: true })
    return () => window.removeEventListener("scroll", updateHeader)
  }, [])

  useEffect(() => {
    if (!productsMenuOpen) return

    function closeProductsMenuOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return

      event.preventDefault()
      suppressProductsMenuHover.current = productsMenuPointerInside.current
      setProductsMenuOpen(false)

      if (productsMenuTrigger.current !== document.activeElement) {
        suppressNextProductsMenuFocus.current = true
        productsMenuTrigger.current?.focus()
      }
    }

    window.addEventListener("keydown", closeProductsMenuOnEscape)
    return () =>
      window.removeEventListener("keydown", closeProductsMenuOnEscape)
  }, [productsMenuOpen])

  const matches = useMemo(
    () => searchLocalizedProducts(searchProducts, query, locale),
    [locale, query, searchProducts],
  )

  function openSearch() {
    searchDialog.current?.showModal()
    window.requestAnimationFrame(() => searchInput.current?.focus())
  }

  function closeMenu() {
    menuDialog.current?.close()
  }

  function closeProductsMenuAfterClick() {
    suppressProductsMenuHover.current = productsMenuPointerInside.current
    setProductsMenuOpen(false)
  }

  function handleProductsMenuFocus() {
    if (suppressNextProductsMenuFocus.current) {
      suppressNextProductsMenuFocus.current = false
      return
    }

    setProductsMenuOpen(true)
  }

  const navLinkClass =
    "relative inline-flex h-21 items-center gap-1 px-1 text-sm font-medium transition after:absolute after:inset-x-1 after:bottom-4 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          solid
            ? "border-border bg-card/95 text-foreground shadow-[0_6px_24px_rgb(74_14_23/.06)] backdrop-blur-xl"
            : "border-transparent bg-linear-to-b from-black/60 to-transparent text-white",
        )}
      >
        <div className="mx-auto flex h-21 max-w-site items-center justify-between gap-3 px-5 sm:gap-5 lg:px-8">
          <Link
            href="/"
            className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={labels.logoAlt}
          >
            <Image
              src={brandLogo}
              alt={labels.logoAlt}
              priority
              className={cn(
                "h-17 w-auto object-contain transition duration-300",
                solid && "invert",
              )}
            />
          </Link>

          <nav
            className="hidden h-full items-center gap-5 lg:flex lg:gap-8"
            aria-label={labels.menu}
          >
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={cn(
                navLinkClass,
                pathname === "/" && "text-accent after:scale-x-100",
              )}
            >
              {labels.nav.home}
            </Link>

            <div
              className="relative flex h-full items-center"
              onPointerEnter={() => {
                productsMenuPointerInside.current = true

                if (!suppressProductsMenuHover.current) {
                  setProductsMenuOpen(true)
                }
              }}
              onPointerLeave={(event) => {
                productsMenuPointerInside.current = false
                suppressProductsMenuHover.current = false

                if (!event.currentTarget.contains(document.activeElement)) {
                  setProductsMenuOpen(false)
                }
              }}
              onFocusCapture={handleProductsMenuFocus}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  setProductsMenuOpen(false)
                }
              }}
            >
              <Link
                ref={productsMenuTrigger}
                href="/products"
                aria-current={
                  pathname.startsWith("/products") ? "page" : undefined
                }
                aria-controls="desktop-products-mega-menu"
                aria-expanded={productsMenuOpen}
                aria-haspopup="true"
                onClick={closeProductsMenuAfterClick}
                className={cn(
                  navLinkClass,
                  pathname.startsWith("/products") &&
                    "text-accent after:scale-x-100",
                )}
              >
                {labels.nav.products}
                <ChevronDown className="size-3.5" aria-hidden="true" />
              </Link>

              <div
                id="desktop-products-mega-menu"
                className={cn(
                  "mega-menu invisible absolute top-full left-1/2 grid w-[min(58rem,92vw)] -translate-x-1/2 translate-y-2 grid-cols-4 gap-6 rounded-lg border border-border bg-card p-7 text-foreground opacity-0 shadow-[0_18px_45px_rgb(74_14_23/.14)] transition duration-200",
                  productsMenuOpen && "visible translate-y-0 opacity-100",
                )}
              >
                {labels.categories.map((category) => (
                  <div key={category.id}>
                    <Link
                      href={`/products?cat=${category.id}`}
                      onClick={closeProductsMenuAfterClick}
                      className="mb-3 block border-b border-border pb-2 font-serif text-base font-semibold text-primary outline-none hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {category.label}
                    </Link>
                    <ul className="space-y-2.5">
                      {category.items.map((item) => (
                        <li key={item.id}>
                          <Link
                            href={`/products?cat=${item.id}`}
                            onClick={closeProductsMenuAfterClick}
                            className="block text-sm text-muted-foreground outline-none transition hover:translate-x-1 hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring rtl:hover:-translate-x-1"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClass}
            >
              2026 Katalog
            </a>

            <Link href="/#about" className={navLinkClass}>
              {labels.nav.about}
            </Link>
            <Link href="/#footer" className={navLinkClass}>
              {labels.nav.contact}
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-accent px-2.5 text-[0.68rem] font-bold tracking-[0.02em] text-primary shadow-sm transition hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3 sm:text-xs lg:hidden"
            >
              2026 Katalog
            </a>
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex size-10 items-center justify-center rounded-full border border-current/25 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              title={labels.searchTitle}
              aria-label={labels.searchTitle}
            >
              <Search className="size-4.5" />
            </button>
            <LocaleSwitcher locale={locale} className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => menuDialog.current?.showModal()}
              className="inline-flex size-10 items-center justify-center rounded-full border border-current/25 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              aria-label={labels.menu}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={searchDialog}
        className="m-auto max-h-[min(42rem,90vh)] w-[min(42rem,calc(100%-2rem))] rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
      >
        <div className="p-5 sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold">
              {labels.search.title}
            </h2>
            <form method="dialog">
              <button
                type="submit"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={labels.search.title}
              >
                <X className="size-4.5" />
              </button>
            </form>
          </div>
          <label className="relative block">
            <Search className="pointer-events-none absolute top-1/2 start-4 size-4.5 -translate-y-1/2 text-muted-foreground" />
            <input
              ref={searchInput}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder={labels.search.placeholder}
              className="h-12 w-full rounded-lg border border-border bg-background ps-11 pe-4 text-sm outline-none transition focus:border-accent focus:ring-3 focus:ring-accent/15"
            />
          </label>

          <div
            className="mt-5 max-h-96 space-y-2 overflow-y-auto"
            aria-live="polite"
          >
            {query.trim() && matches.length === 0 ? (
              <p className="rounded-lg bg-muted/55 px-4 py-8 text-center text-sm text-muted-foreground">
                {labels.search.noResults}
              </p>
            ) : null}
            {matches.map((product) => {
              const translation = product.translations[locale]
              if (!translation) return null

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  onClick={() => searchDialog.current?.close()}
                  className="flex items-center gap-4 rounded-lg border border-transparent p-2 outline-none transition hover:border-border hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {product.imageSrc ? (
                    <Image
                      src={product.imageSrc}
                      alt=""
                      width={72}
                      height={72}
                      unoptimized
                      className="size-18 rounded-md bg-muted object-cover"
                    />
                  ) : (
                    <span className="flex size-18 items-center justify-center rounded-md bg-muted">
                      <Sofa className="size-5 text-muted-foreground" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block truncate font-serif text-base font-semibold">
                      {translation.title}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {translation.category} · {product.leadTime[locale]}
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </dialog>

      <dialog
        ref={menuDialog}
        className="ms-0 me-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none translate-x-0 border-0 bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm rtl:ms-auto rtl:me-0"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMenu()
          }
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-21 items-center justify-between border-b border-border px-5">
            <Link
              href="/"
              onClick={closeMenu}
              className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={labels.logoAlt}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brandLogo.src}
                alt={labels.logoAlt}
                className="h-16 w-auto object-contain invert"
              />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={labels.menu}
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-5" aria-label={labels.menu}>
            <div className="grid gap-2 text-base font-semibold">
              <Link
                href="/"
                onClick={closeMenu}
                className="rounded-md px-3 py-3 hover:bg-muted"
              >
                {labels.nav.home}
              </Link>
              <Link
                href="/products"
                onClick={closeMenu}
                className="rounded-md px-3 py-3 hover:bg-muted"
              >
                {labels.nav.products}
              </Link>
              <Link
                href="/#about"
                onClick={closeMenu}
                className="rounded-md px-3 py-3 hover:bg-muted"
              >
                {labels.nav.about}
              </Link>
              <Link
                href="/#footer"
                onClick={closeMenu}
                className="rounded-md px-3 py-3 hover:bg-muted"
              >
                {labels.nav.contact}
              </Link>
            </div>

            <div className="my-5 border-t border-border pt-5">
              <p className="mb-3 px-3 text-xs font-bold tracking-[0.18em] text-primary uppercase">
                {labels.mobile.categoriesLabel}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {labels.categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/products?cat=${category.id}`}
                    onClick={closeMenu}
                    className="rounded-md border border-border px-3 py-3 text-sm hover:border-border-hover hover:bg-muted"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            </div>
            <LocaleSwitcher locale={locale} className="sm:hidden" />
          </nav>
        </div>
      </dialog>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid h-[calc(4.25rem+env(safe-area-inset-bottom))] grid-cols-3 border-t border-border bg-card/96 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgb(74_14_23/.08)] backdrop-blur-xl lg:hidden"
        aria-label={labels.menu}
      >
        <Link
          href="/products"
          className={cn(
            "flex flex-col items-center justify-center gap-1 text-[0.72rem] font-semibold text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            pathname.startsWith("/products") && "text-primary",
          )}
        >
          <Sofa className="size-[1.375rem]" />
          {labels.mobile.bottomProducts}
        </Link>
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center gap-1 text-[0.72rem] font-semibold text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            pathname === "/" && "text-primary",
          )}
        >
          <Home className="size-[1.375rem]" />
          {labels.mobile.bottomHome}
        </Link>
        {WHATSAPP_URL ? (
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 text-[0.72rem] font-semibold text-whatsapp focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <MessageCircle className="size-[1.375rem]" />
            {labels.mobile.bottomWhatsapp}
          </a>
        ) : (
          <span
            className="flex flex-col items-center justify-center gap-1 text-[0.72rem] font-semibold text-muted-foreground"
            aria-disabled="true"
          >
            <MessageCircle className="size-[1.375rem]" aria-hidden="true" />
            {labels.mobile.bottomWhatsapp}
          </span>
        )}
      </nav>
    </>
  )
}

export type { SiteHeaderLabels }
