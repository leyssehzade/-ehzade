import { describe, expect, it } from "vitest"

import {
  createLocalizedWhatsAppMessage,
  createWhatsAppInquiry,
  createWhatsAppUrl,
  isValidE164,
} from "../lib/domain/whatsapp"

const products = [
  {
    id: "product-one",
    titles: {
      tr: "ASLI Genç Odası Takımı",
      en: "ASLI Youth Room Set",
      ar: "طقم غرفة شباب أسلي",
    },
  },
]

describe("localized WhatsApp message generation", () => {
  it("preserves the audited Turkish message structure", () => {
    expect(createLocalizedWhatsAppMessage("ASLI Genç Odası Takımı", "tr")).toBe(
      "Merhaba ŞEHZADE Mobilya,\n\nAşağıdaki ürün için sipariş vermek istiyorum:\n\n📦 Ürün: ASLI Genç Odası Takımı\n\nSipariş süreci ve detaylar hakkında bilgi verebilir misiniz?",
    )
  })

  it("uses localized labels and localized product titles", () => {
    expect(
      createWhatsAppInquiry(products, "product-one", "en")?.message,
    ).toContain("📦 Product: ASLI Youth Room Set")
    expect(
      createWhatsAppInquiry(products, "product-one", "ar")?.message,
    ).toContain("📦 المنتج: طقم غرفة شباب أسلي")
  })
})

describe("WhatsApp URL generation", () => {
  it("uses E.164 digits and encodes the message exactly once", () => {
    const message = "Ürün: ASLI & ATLAS"
    const url = new URL(createWhatsAppUrl("+905525795151", message))

    expect(url.origin + url.pathname).toBe("https://api.whatsapp.com/send")
    expect(url.searchParams.get("phone")).toBe("905525795151")
    expect(url.searchParams.get("text")).toBe(message)
  })

  it.each(["905525795151", "+00", "+90 552 579 51 51", "+1234567890123456"])(
    "rejects invalid E.164 value %s",
    (phone) => {
      expect(isValidE164(phone)).toBe(false)
      expect(() => createWhatsAppUrl(phone, "message")).toThrow(TypeError)
    },
  )

  it("returns null for an unknown product ID", () => {
    expect(createWhatsAppInquiry(products, "unknown", "tr")).toBeNull()
  })
})
