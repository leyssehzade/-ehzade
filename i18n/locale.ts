import { SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/domain/search"

export const DEFAULT_LOCALE: SupportedLocale = "tr"
export const LOCALE_COOKIE = "site_lang"

export function isSupportedLocale(value: string): value is SupportedLocale {
  return SUPPORTED_LOCALES.some((locale) => locale === value)
}

export function getLocaleDirection(locale: SupportedLocale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr"
}
