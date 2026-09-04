import Link from "next/link"
import { PackageX } from "lucide-react"

import { Container } from "@/components/shared/container"
import { Button } from "@/components/ui/button"
import { getRequestLocale } from "@/i18n/config"
import { getMessages } from "@/i18n/get-messages"

export default async function NotFound() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)

  return (
    <main
      id="main-content"
      className="flex min-h-[75vh] items-center pt-24 pb-16"
    >
      <Container className="text-center">
        <PackageX className="mx-auto size-11 text-accent" aria-hidden="true" />
        <h1 className="mt-5 font-serif text-4xl font-semibold text-primary sm:text-5xl">
          {messages.product.detail.notFound}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
          {messages.product.detail.notFoundMessage}
        </p>
        <Button asChild size="lg" className="mt-7">
          <Link href="/products">{messages.product.detail.backToAll}</Link>
        </Button>
      </Container>
    </main>
  )
}
