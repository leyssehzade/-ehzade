import { cookies } from "next/headers"

import { DEFAULT_LOCALE, isSupportedLocale, LOCALE_COOKIE } from "@/i18n/locale"
import type { SupportedLocale } from "@/lib/domain/search"

export async function getRequestLocale(): Promise<SupportedLocale> {
  const cookieStore = await cookies()
  const value = cookieStore.get(LOCALE_COOKIE)?.value

  return value && isSupportedLocale(value) ? value : DEFAULT_LOCALE
}

export { getLocaleDirection } from "@/i18n/locale"
