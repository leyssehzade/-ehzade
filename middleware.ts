import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

import { isActivePublicProductId } from "@/lib/catalog/public-product-ids"

/**
 * OpenNext 1.20 currently supports this Edge middleware convention but not the
 * Next 16 Node-runtime proxy equivalent. Keep this narrow pre-stream 404 guard
 * until the adapter supports proxy.ts.
 */
export function middleware(request: NextRequest) {
  const id = request.nextUrl.pathname.slice("/products/".length)

  if (isActivePublicProductId(id)) {
    return NextResponse.next()
  }

  return NextResponse.rewrite(new URL("/__not-found", request.url), {
    status: 404,
  })
}

export const config = {
  matcher: "/products/:id",
}
