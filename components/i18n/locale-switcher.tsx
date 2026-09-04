"use client"

import { useRouter } from "next/navigation"

import { getLocaleDirection, LOCALE_COOKIE } from "@/i18n/locale"
import type { SupportedLocale } from "@/lib/domain/search"
import { cn } from "@/lib/utils"

interface LocaleSwitcherProps {
  className?: string
  locale: SupportedLocale
}

const localeNames: Record<SupportedLocale, string> = {
  ar: "العربية",
  en: "English",
  tr: "Türkçe",
}

export function LocaleSwitcher({ className, locale }: LocaleSwitcherProps) {
  const router = useRouter()

  function selectLocale(nextLocale: SupportedLocale) {
    if (nextLocale === locale) {
      return
    }

    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`
    window.localStorage.setItem("site_lang", nextLocale)
    document.documentElement.lang = nextLocale
    document.documentElement.dir = getLocaleDirection(nextLocale)
    router.refresh()
  }

  return (
    <label className={cn("relative inline-flex items-center", className)}>
      <span className="sr-only">{localeNames[locale]}</span>
      <select
        value={locale}
        onChange={(event) =>
          selectLocale(event.currentTarget.value as SupportedLocale)
        }
        className="h-10 cursor-pointer appearance-none rounded-md border border-current/25 bg-transparent py-2 ps-3 pe-8 text-xs font-bold tracking-[0.08em] outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={localeNames[locale]}
      >
        {Object.entries(localeNames).map(([value, name]) => (
          <option key={value} value={value} className="bg-card text-foreground">
            {name}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute end-3 text-[0.6rem]">
        ▾
      </span>
    </label>
  )
}
