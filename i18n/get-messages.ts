import ar from "@/i18n/messages/ar.json"
import en from "@/i18n/messages/en.json"
import tr from "@/i18n/messages/tr.json"
import type { SupportedLocale } from "@/lib/domain/search"

export type Messages = typeof tr

const messages: Record<SupportedLocale, Messages> = {
  ar,
  en,
  tr,
}

export function getMessages(locale: SupportedLocale): Messages {
  return messages[locale]
}
