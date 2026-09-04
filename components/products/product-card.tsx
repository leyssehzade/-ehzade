import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ImageOff, MessageCircle } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { PublicProduct } from "@/lib/catalog/repository"
import type { SupportedLocale } from "@/lib/domain/search"
import {
  createLocalizedWhatsAppMessage,
  createWhatsAppUrl,
} from "@/lib/domain/whatsapp"

interface ProductCardLabels {
  bestseller: string
  detail: string
  new: string
  order: string
}

interface ProductCardProps {
  labels: ProductCardLabels
  locale: SupportedLocale
  product: PublicProduct
  whatsappE164: string | null
}

export function ProductCard({ labels, locale, product, whatsappE164 }: ProductCardProps) {
  const mainImage = product.images.find((image) => image.role === "main")
  const inquiryUrl = whatsappE164
    ? createWhatsAppUrl(
        whatsappE164,
        createLocalizedWhatsAppMessage(product.title, locale),
      )
    : null

  return (
    <article className="group flex flex-col overflow-visible rounded-lg border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-[0_20px_48px_rgb(122_27_40/.15)] focus-within:border-border-hover focus-within:shadow-brand">
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-square overflow-hidden bg-muted outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring"
      >
        {mainImage?.src ? (
          <Image
            src={mainImage.src}
            alt={mainImage.alt}
            width={mainImage.width}
            height={mainImage.height}
            unoptimized
            sizes="(max-width: 768px) 46vw, (max-width: 1499px) 28vw, 20vw"
            className="size-full object-cover transition-transform duration-600 group-hover:scale-[1.055]"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-muted-foreground">
            <ImageOff className="size-7" aria-hidden="true" />
          </span>
        )}
        <span className="absolute top-3 start-3 flex flex-col items-start gap-1.5">
          {product.isNew ? (
            <Badge className="px-2 py-0.5 text-[0.58rem] uppercase">
              {labels.new}
            </Badge>
          ) : null}
          {product.isBestseller ? (
            <Badge
              variant="secondary"
              className="px-2 py-0.5 text-[0.58rem] uppercase"
            >
              {labels.bestseller}
            </Badge>
          ) : null}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[0.61rem] font-semibold tracking-[0.1em] text-secondary uppercase sm:text-[0.7rem]">
          {product.categoryName}
          {product.materials[0] ? ` · ${product.materials[0]}` : ""}
        </p>
        <h2 className="mt-2 font-serif text-base leading-tight font-semibold text-foreground sm:text-xl">
          <Link
            href={`/products/${product.id}`}
            className="rounded-sm outline-none hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring"
          >
            {product.title}
          </Link>
        </h2>
        <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3 sm:mt-5">
          <span className="text-[0.66rem] font-semibold text-secondary sm:text-xs">
            {product.leadTime}
          </span>
          <span className="flex items-center gap-1">
            <Link
              href={`/products/${product.id}`}
              className="hidden items-center gap-1 rounded-sm text-xs font-semibold text-primary outline-none hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
            >
              {labels.detail}
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>
            {inquiryUrl ? (
              <a
                href={inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={labels.order}
                aria-label={`${labels.order}: ${product.title}`}
                className="inline-flex size-8 items-center justify-center rounded-full border border-border text-primary outline-none transition hover:border-whatsapp hover:bg-whatsapp hover:text-white focus-visible:ring-2 focus-visible:ring-ring sm:size-9"
              >
                <MessageCircle className="size-4" />
              </a>
            ) : (
              <span
                className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground sm:size-9"
                aria-disabled="true"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
              </span>
            )}
          </span>
        </div>
      </div>
    </article>
  )
}

export type { ProductCardLabels }
