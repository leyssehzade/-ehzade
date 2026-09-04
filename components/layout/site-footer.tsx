import Image from "next/image"
import Link from "next/link"
import { Mail, MessageCircle, Phone } from "lucide-react"

import { FooterLandscapeReveal } from "@/components/layout/footer-landscape-reveal"
import { Button } from "@/components/ui/button"
import type { Messages } from "@/i18n/get-messages"
import { brandLogo } from "@/lib/media/local-assets"

interface SiteFooterProps {
  messages: Messages
  whatsappE164: string | null
}

export function SiteFooter({ messages, whatsappE164 }: SiteFooterProps) {
  return (
    <footer id="footer" className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-site gap-x-10 gap-y-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(9rem,0.75fr)_minmax(10rem,0.9fr)_minmax(17rem,1.65fr)] lg:px-8">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Image
              src={brandLogo}
              alt={messages.footer.brandName}
              priority
              width={220}
              height={80}
              className="h-auto w-[200px] object-contain invert"
            />
          </Link>
          <div className="mt-5 flex gap-2">
            {whatsappE164 ? (
              <Button asChild size="icon" variant="outline">
                <a
                  href={`https://api.whatsapp.com/send?phone=${whatsappE164.replace(/^\+/, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={messages.footer.whatsappTitle}
                >
                  <MessageCircle className="size-4.5" />
                </a>
              </Button>
            ) : (
              <Button size="icon" variant="outline" disabled aria-disabled="true">
                <MessageCircle className="size-4.5" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
            {messages.footer.quickMenu}
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-secondary">
                {messages.footer.links.home}
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-secondary">
                {messages.footer.links.productCatalog}
              </Link>
            </li>
            <li>
              <Link href="/#about" className="hover:text-secondary">
                {messages.footer.links.legacy}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
            {messages.footer.links.categories}
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link
                href="/products?cat=bedroom"
                className="hover:text-secondary"
              >
                {messages.footer.categories.bedroom}
              </Link>
            </li>
            <li>
              <Link
                href="/products?cat=dining-room"
                className="hover:text-secondary"
              >
                {messages.footer.categories.dining}
              </Link>
            </li>
            <li>
              <Link
                href="/products?cat=youth-room"
                className="hover:text-secondary"
              >
                {messages.footer.categories.youth}
              </Link>
            </li>
            <li>
              <Link
                href="/products?cat=individual-products"
                className="hover:text-secondary"
              >
                {messages.footer.categories.single}
              </Link>
            </li>
          </ul>
        </div>

        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
            {messages.footer.links.contact}
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
            <p className="max-w-md">{messages.footer.address}</p>

            <div className="grid gap-1.5">
              <a
                href="tel:+905525795151"
                className="inline-flex min-h-10 w-fit max-w-full items-center gap-2 rounded-sm transition hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span dir="ltr">{messages.footer.phone}</span>
              </a>
              <a
                href="mailto:info@sehzademobilya.com.tr"
                className="inline-flex min-h-10 w-fit max-w-full items-center gap-2 rounded-sm transition hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span dir="ltr" className="min-w-0 break-all">
                  {messages.footer.email}
                </span>
              </a>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              <a
                href="https://www.instagram.com/sehzademobilya/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-sm transition hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 shrink-0"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/sehzademobilyacomtr/?locale=tr_TR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-sm transition hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4 shrink-0"
                >
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.25 10.44 22v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2V8.6h-1.25c-1.24 0-1.63.77-1.63 1.56v1.9h2.77l-.44 2.91h-2.33V22C18.34 21.25 22 17.08 22 12.06Z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>

            <div className="border-t border-border pt-4">
              <p className="font-semibold text-primary">
                {messages.footer.hoursLabel}
              </p>
              <ul className="mt-1 space-y-0.5">
                <li>{messages.footer.hours.weekdays}</li>
                <li>{messages.footer.hours.saturday}</li>
                <li>{messages.footer.hours.sunday}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <FooterLandscapeReveal />
    </footer>
  )
}
