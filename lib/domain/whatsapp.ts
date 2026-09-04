import type { SupportedLocale } from "./search.ts"

export const DEFAULT_WHATSAPP_E164 = "+905525795151"

export interface WhatsAppProduct {
  id: string
  titles: Partial<Record<SupportedLocale, string>>
}

export interface WhatsAppInquiry {
  message: string
  url: string
}

const MESSAGE_BUILDERS: Record<SupportedLocale, (title: string) => string> = {
  tr: (title) =>
    `Merhaba ŞEHZADE Mobilya,\n\nAşağıdaki ürün için sipariş vermek istiyorum:\n\n📦 Ürün: ${title}\n\nSipariş süreci ve detaylar hakkında bilgi verebilir misiniz?`,
  en: (title) =>
    `Hello ŞEHZADE Furniture,\n\nI would like to order the following product:\n\n📦 Product: ${title}\n\nCould you please provide information about the ordering process and details?`,
  ar: (title) =>
    `مرحباً أثاث ŞEHZADE،\n\nأرغب في طلب المنتج التالي:\n\n📦 المنتج: ${title}\n\nهل يمكنكم تزويدي بمعلومات عن عملية الطلب والتفاصيل؟`,
}

/** E.164 canonical form: leading plus, non-zero country code, 8–15 digits. */
export function isValidE164(value: string): boolean {
  return /^\+[1-9]\d{7,14}$/.test(value)
}

export function createLocalizedWhatsAppMessage(
  productTitle: string,
  locale: SupportedLocale,
): string {
  return MESSAGE_BUILDERS[locale](productTitle)
}

export function createWhatsAppUrl(phoneE164: string, message: string): string {
  if (!isValidE164(phoneE164)) {
    throw new TypeError(`Invalid E.164 phone number: ${phoneE164}`)
  }

  return `https://api.whatsapp.com/send?phone=${phoneE164.slice(1)}&text=${encodeURIComponent(message)}`
}

/** Returns null for unknown IDs or unavailable locale titles. */
export function createWhatsAppInquiry(
  products: readonly WhatsAppProduct[],
  productId: string,
  locale: SupportedLocale,
  phoneE164 = DEFAULT_WHATSAPP_E164,
): WhatsAppInquiry | null {
  const product = products.find((candidate) => candidate.id === productId)
  const title = product?.titles[locale]

  if (!title) {
    return null
  }

  const message = createLocalizedWhatsAppMessage(title, locale)

  return {
    message,
    url: createWhatsAppUrl(phoneE164, message),
  }
}
