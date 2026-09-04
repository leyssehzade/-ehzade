import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"

const SCRIPT_DIRECTORY = path.dirname(fileURLToPath(import.meta.url))
export const REPOSITORY_ROOT = path.resolve(SCRIPT_DIRECTORY, "../..")
export const GENERATED_DIRECTORY = path.join(
  REPOSITORY_ROOT,
  "db/seed/generated",
)
export const MESSAGE_DIRECTORY = path.join(REPOSITORY_ROOT, "i18n/messages")

const AUDITED_SOURCE_COMMIT = "88e4067611842e4cab0bbac458fdfd98fe2dd94e"
const SOURCE_FILES = [
  "app.js",
  "stores.js",
  "turkey-cities.json",
  "locales/tr.json",
  "locales/en.json",
  "locales/ar.json",
]
const EXPECTED_SOURCE_SHA256 = {
  "app.js": "770c28665b84154526181ddc73da192404ef801be1aefffefc5fc913c0439cfd",
  "locales/ar.json":
    "f5269d81f7708c17223bbba06cab0fc51bba39ee678c01a64ed97681134bbb9d",
  "locales/en.json":
    "8611c279ef7bc358c17858555d336ababbd85d2b6886daa4f5a94aea0cc6aaa1",
  "locales/tr.json":
    "1e505d74cedc5c69ed71e46f241f5d12f8dda129f05bf7ff3341ca5df140cd3f",
  "stores.js":
    "21ad2b4aa26c1bb728581a6f7e8570bbd0f5cbdaa2b8e7b88a226a0fa772d206",
  "turkey-cities.json":
    "023b4f530c18738aaf3ceb56fd1d6f399f2f13817e5f95c391c93b1331ebb87f",
}

export const LOCALES = [
  { code: "tr", direction: "ltr", isDefault: true, name: "Türkçe" },
  { code: "en", direction: "ltr", isDefault: false, name: "English" },
  { code: "ar", direction: "rtl", isDefault: false, name: "العربية" },
]
const LOCALE_CODES = LOCALES.map(({ code }) => code)

const CATEGORY_DEFINITIONS = [
  {
    id: "bedroom",
    messagePath: "products.mobile.categories.bedroom",
    parentId: null,
  },
  {
    id: "dining-room",
    messagePath: "products.mobile.categories.dining",
    parentId: null,
  },
  {
    id: "dining-room-sets",
    messagePath: "products.mobile.categories.diningSets",
    parentId: "dining-room",
  },
  {
    id: "dining-tables",
    messagePath: "products.mobile.categories.diningTables",
    parentId: "dining-room",
  },
  {
    id: "chairs",
    messagePath: "products.mobile.categories.chairs",
    parentId: "dining-room",
  },
  {
    id: "youth-room",
    messagePath: "products.mobile.categories.youth",
    parentId: null,
  },
  {
    id: "youth-room-sets",
    messagePath: "products.mobile.categories.youthSet",
    parentId: "youth-room",
  },
  {
    id: "desks",
    messagePath: "products.mobile.categories.desk",
    parentId: "youth-room",
  },
  {
    id: "dressers",
    messagePath: "products.mobile.categories.dresser",
    parentId: "youth-room",
  },
  {
    id: "wardrobes",
    messagePath: "products.mobile.categories.cabinet",
    parentId: "youth-room",
  },
  {
    id: "nightstands",
    messagePath: "products.mobile.categories.nightstand",
    parentId: "youth-room",
  },
  {
    id: "individual-products",
    messagePath: "products.mobile.categories.single",
    parentId: null,
  },
]

const PRODUCT_CATEGORY_IDS = {
  "Genç Odası Takımı": "youth-room-sets",
  Komodin: "nightstands",
  Şifonyer: "dressers",
  "Çalışma Masası": "desks",
  Dolap: "wardrobes",
  Sandalyeler: "chairs",
  "Yemek Masaları": "dining-tables",
  "Yatak Odası": "bedroom",
  "Tekli Ürünler": "individual-products",
}

const MATERIAL_TRANSLATIONS = {
  AYTAŞI: { en: "AYTAŞI", ar: "AYTAŞI" },
  "AYTAŞI-AMALFİ": { en: "AYTAŞI-AMALFİ", ar: "AYTAŞI-AMALFİ" },
  "AYTAŞI-KUMBEJİ": { en: "AYTAŞI-KUMBEJİ", ar: "AYTAŞI-KUMBEJİ" },
  "E1 Sınıfı Masif Meşe & MDF": {
    en: "E1-Class Solid Oak & MDF",
    ar: "خشب بلوط صلب وMDF من الفئة E1",
  },
  "Soft-Close Menteşe & Çekmece": {
    en: "Soft-Close Hinges & Drawers",
    ar: "مفصلات وأدراج بإغلاق ناعم",
  },
  "Metal Kulp & Ayak": { en: "Metal Handles & Legs", ar: "مقابض وأرجل معدنية" },
  "E1 Sınıfı MDF": { en: "E1-Class MDF", ar: "ألواح MDF من الفئة E1" },
  "Soft-Close Menteşe": { en: "Soft-Close Hinges", ar: "مفصلات بإغلاق ناعم" },
  "Ahşap Detaylar": { en: "Wooden Details", ar: "تفاصيل خشبية" },
  "Metal Kulplar": { en: "Metal Handles", ar: "مقابض معدنية" },
  "Soft-Close Frenli Ray": {
    en: "Soft-Close Drawer Slides",
    ar: "مسارات أدراج بإغلاق ناعم",
  },
  "Metal Ayaklar": { en: "Metal Legs", ar: "أرجل معدنية" },
  "Soft-Close Çekmece": { en: "Soft-Close Drawer", ar: "درج بإغلاق ناعم" },
  "Metal Kulp": { en: "Metal Handle", ar: "مقبض معدني" },
  "Masif Ayaklar": { en: "Solid Wood Legs", ar: "أرجل من الخشب الصلب" },
  "Soft-Close Çekmece Sistemi": {
    en: "Soft-Close Drawer System",
    ar: "نظام أدراج بإغلاق ناعم",
  },
  "Meşe Kaplama Tabla": { en: "Oak-Veneer Top", ar: "سطح بقشرة البلوط" },
  "Sürgülü Kapak Sistemi": {
    en: "Sliding Door System",
    ar: "نظام أبواب منزلقة",
  },
  "Masif Ahşap İskelet": { en: "Solid Wood Frame", ar: "هيكل من الخشب الصلب" },
  "Döşemeli Kumaş": { en: "Upholstery Fabric", ar: "قماش تنجيد" },
  "Konforlu Sünger Oturum": {
    en: "Comfortable Foam Seat",
    ar: "مقعد إسفنجي مريح",
  },
  "Masif Meşe": { en: "Solid Oak", ar: "بلوط صلب" },
  "Ahşap Ayak": { en: "Wooden Legs", ar: "أرجل خشبية" },
  "Koruyucu Cila Katmanı": {
    en: "Protective Varnish Coating",
    ar: "طبقة ورنيش واقية",
  },
}

const PROJECT_TRANSLATIONS = {
  "proj-grand-hotel-istanbul": {
    en: {
      title: "Grand Luxury Hotel Istanbul",
      category: "Hotel Projects",
      location: "Istanbul, Türkiye",
      scope: "120 Custom-Made Chairs, 35 Suite Sofa Sets, 4 Lobby Bars",
      client: "Prestige Hospitality Grubu",
      architect: "Studio Mimarlık & Tasarım",
      description:
        "ŞEHZADE produced custom bedroom and seating-group furniture for the hotel's restaurant and lobby lounge.",
    },
    ar: {
      title: "فندق غراند الفاخر في إسطنبول",
      category: "مشاريع الفنادق",
      location: "إسطنبول، تركيا",
      scope: "120 كرسيًا مصنوعًا حسب الطلب، 35 طقم أرائك للأجنحة، 4 حانات ردهة",
      client: "Prestige Hospitality Grubu",
      architect: "Studio Mimarlık & Tasarım",
      description:
        "صنّعت ŞEHZADE أثاث غرف نوم ومجموعات جلوس مخصصًا لمطعم الفندق وصالة الردهة.",
    },
  },
  "proj-villa-ankara": {
    en: {
      title: "Private Villa Residential Project",
      category: "Residential Projects",
      location: "Ankara, Türkiye",
      scope:
        "Complete Custom Home Furniture Package (Bedroom, Living Room, Dining Room)",
      client: "Private Client",
      architect: "Anadolu Mimarlık Atölyesi",
      description:
        "A custom residential furniture package including a solid-oak bedroom set, desk, and wardrobe.",
    },
    ar: {
      title: "مشروع فيلا سكنية خاصة",
      category: "مشاريع سكنية",
      location: "أنقرة، تركيا",
      scope:
        "حزمة أثاث مخصصة كاملة للمسكن (غرفة النوم، غرفة المعيشة، غرفة الطعام)",
      client: "عميل خاص",
      architect: "Anadolu Mimarlık Atölyesi",
      description:
        "حزمة أثاث سكني مخصصة تشمل طقم غرفة نوم من البلوط الصلب ومكتبًا ودولابًا.",
    },
  },
  "proj-restoran-izmir": {
    en: {
      title: "Prestige Gourmet Restaurant",
      category: "Restaurant Projects",
      location: "Izmir, Türkiye",
      scope: "80 Oak Chairs, 20 Walnut Tables, Custom Bar Area",
      client: "Prestige Gastronomi",
      architect: "Ege Mimarlık Ofisi",
      description:
        "A complete furniture set made from solid walnut and oak leather.",
    },
    ar: {
      title: "مطعم بريستيج للذواقة",
      category: "مشاريع المطاعم",
      location: "إزمير، تركيا",
      scope: "80 كرسيًا من البلوط، 20 طاولة من الجوز، منطقة بار مخصصة",
      client: "Prestige Gastronomi",
      architect: "Ege Mimarlık Ofisi",
      description: "مجموعة أثاث كاملة مصنوعة من الجوز الصلب وجلد البلوط.",
    },
  },
}

const UI_MESSAGE_ADDITIONS = {
  tr: {
    "products.bestseller": "Çok Satan",
    "products.detail": "Detaylı İncele",
    "products.new": "Yeni",
    "products.noResults": "Bu kategoride henüz ürün bulunmamaktadır.",
    "products.order": "Sipariş Ver",
    "products.ready": "1 Günde Hazır",
    "products.sidebar.all": "Tüm Ürünler",
    "products.sidebar.bedroom": "Yatak Odası",
    "products.sidebar.dining": "Yemek Odası",
    "products.sidebar.single": "Tekli Ürünler",
    "products.sidebar.youth": "Genç Odası",
    "storeFinder.noProvinceMatch": "Eşleşen il bulunamadı.",
    "storeFinder.regionTypes.domestic": "Yurt İçi",
    "storeFinder.regionTypes.international": "Yurt Dışı",
    "storeFinder.regionTypes.outlet": "Outlet",
    "storeFinder.resultsFound": "mağaza bulundu",
    "storeFinder.noResult": "Bu ilde mağaza bulunamadı.",
    "storeFinder.subtitle":
      "İl seçerek Şehzade Mobilya mağazalarını görüntüleyin.",
    "storeFinder.temporaryNotice":
      "Bu sayfadaki mağaza bilgileri, Mağaza Bul deneyimini test etmek için kullanılan geçici örnek verilerdir.",
  },
  en: {
    "products.bestseller": "Bestseller",
    "products.detail": "View Details",
    "products.new": "New",
    "products.noResults": "No products are available in this category yet.",
    "products.order": "Order Now",
    "products.ready": "Ready in 1 Day",
    "products.sidebar.all": "All Products",
    "products.sidebar.bedroom": "Bedroom",
    "products.sidebar.dining": "Dining Room",
    "products.sidebar.single": "Individual Products",
    "products.sidebar.youth": "Youth Room",
    "storeFinder.noProvinceMatch": "No matching province was found.",
    "storeFinder.regionTypes.domestic": "Domestic",
    "storeFinder.regionTypes.international": "International",
    "storeFinder.regionTypes.outlet": "Outlet",
    "storeFinder.resultsFound": "stores found",
    "storeFinder.noResult": "No store was found in this province.",
    "storeFinder.subtitle": "Select a province to view Şehzade Mobilya stores.",
    "storeFinder.temporaryNotice":
      "The store information on this page is temporary sample data used to test the Store Finder experience.",
  },
  ar: {
    "storeFinder.noProvinceMatch": "لم يتم العثور على محافظة مطابقة.",
    "storeFinder.regionTypes.domestic": "محلي",
    "storeFinder.regionTypes.international": "دولي",
    "storeFinder.regionTypes.outlet": "منفذ بيع",
    "storeFinder.resultsFound": "متاجر موجودة",
    "storeFinder.noResult": "لم يتم العثور على متجر في هذه المحافظة.",
    "storeFinder.subtitle": "اختر محافظة لعرض متاجر أثاث شهزاده.",
    "storeFinder.temporaryNotice":
      "معلومات المتاجر في هذه الصفحة هي بيانات نموذجية مؤقتة تُستخدم لاختبار تجربة البحث عن متجر.",
  },
}

const UI_MESSAGE_OVERRIDES = {}

const E164_PATTERN = /^\+[1-9]\d{7,14}$/
const ASCII_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const ALLOWED_EXTERNAL_MEDIA_HOSTS = new Set(["images.unsplash.com"])

function readText(relativePath) {
  return fs.readFileSync(path.join(REPOSITORY_ROOT, relativePath), "utf8")
}

function normalizedTextSha256(text) {
  return crypto
    .createHash("sha256")
    .update(text.replace(/\r\n/g, "\n"))
    .digest("hex")
}

function assertAuditedSourceHashes() {
  const actual = Object.fromEntries(
    SOURCE_FILES.map((relativePath) => [
      relativePath,
      normalizedTextSha256(readText(relativePath)),
    ]),
  )
  for (const [relativePath, expected] of Object.entries(
    EXPECTED_SOURCE_SHA256,
  )) {
    if (actual[relativePath] !== expected) {
      throw new Error(
        `Audited source drift in ${relativePath}: expected ${expected}, received ${actual[relativePath]}`,
      )
    }
  }
  return actual
}

function mergeDisjointObjects(left, right, pathParts) {
  if (!isPlainObject(left) || !isPlainObject(right)) {
    throw new Error(
      `Duplicate JSON key cannot be merged at ${pathParts.join(".")}`,
    )
  }
  const result = { ...left }
  for (const [key, value] of Object.entries(right)) {
    if (Object.hasOwn(result, key)) {
      if (stableJson(result[key]) === stableJson(value)) continue
      if (isPlainObject(result[key]) && isPlainObject(value)) {
        result[key] = mergeDisjointObjects(result[key], value, [
          ...pathParts,
          key,
        ])
        continue
      }
      throw new Error(
        `Conflicting nested duplicate JSON key at ${[...pathParts, key].join(".")}`,
      )
    }
    result[key] = value
  }
  return result
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

export function parseJsonRejectDuplicates(text, options = {}) {
  const allowedMergePaths = new Set(options.allowedMergePaths ?? [])
  const duplicates = []
  let index = 0

  function fail(message) {
    throw new SyntaxError(`${options.filename ?? "JSON"}:${index}: ${message}`)
  }

  function skipWhitespace() {
    while (/\s/u.test(text[index] ?? "")) index += 1
  }

  function parseString() {
    const start = index
    if (text[index] !== '"') fail("expected string")
    index += 1
    let escaped = false
    while (index < text.length) {
      const character = text[index]
      index += 1
      if (escaped) {
        escaped = false
      } else if (character === "\\") {
        escaped = true
      } else if (character === '"') {
        return JSON.parse(text.slice(start, index))
      }
    }
    fail("unterminated string")
  }

  function parseNumber() {
    const match = text
      .slice(index)
      .match(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/u)
    if (!match) fail("invalid number")
    index += match[0].length
    return Number(match[0])
  }

  function parseArray(pathParts) {
    const result = []
    index += 1
    skipWhitespace()
    if (text[index] === "]") {
      index += 1
      return result
    }
    while (index < text.length) {
      result.push(parseValue([...pathParts, String(result.length)]))
      skipWhitespace()
      if (text[index] === "]") {
        index += 1
        return result
      }
      if (text[index] !== ",") fail("expected ',' or ']' in array")
      index += 1
      skipWhitespace()
    }
    fail("unterminated array")
  }

  function parseObject(pathParts) {
    const result = {}
    index += 1
    skipWhitespace()
    if (text[index] === "}") {
      index += 1
      return result
    }
    while (index < text.length) {
      const key = parseString()
      skipWhitespace()
      if (text[index] !== ":") fail("expected ':' after object key")
      index += 1
      skipWhitespace()
      const keyPath = [...pathParts, key]
      const value = parseValue(keyPath)
      if (Object.hasOwn(result, key)) {
        const dottedPath = keyPath.join(".")
        duplicates.push(dottedPath)
        if (!allowedMergePaths.has(dottedPath)) {
          throw new SyntaxError(
            `${options.filename ?? "JSON"}: duplicate key ${dottedPath}`,
          )
        }
        result[key] = mergeDisjointObjects(result[key], value, keyPath)
      } else {
        result[key] = value
      }
      skipWhitespace()
      if (text[index] === "}") {
        index += 1
        return result
      }
      if (text[index] !== ",") fail("expected ',' or '}' in object")
      index += 1
      skipWhitespace()
    }
    fail("unterminated object")
  }

  function parseValue(pathParts) {
    skipWhitespace()
    const character = text[index]
    if (character === "{") return parseObject(pathParts)
    if (character === "[") return parseArray(pathParts)
    if (character === '"') return parseString()
    if (text.startsWith("true", index)) {
      index += 4
      return true
    }
    if (text.startsWith("false", index)) {
      index += 5
      return false
    }
    if (text.startsWith("null", index)) {
      index += 4
      return null
    }
    if (character === "-" || /\d/u.test(character ?? "")) return parseNumber()
    fail("unexpected token")
  }

  const value = parseValue([])
  skipWhitespace()
  if (index !== text.length) fail("trailing content")
  return { duplicates, value }
}

function extractJavaScriptArray(source, constantName) {
  const marker = `const ${constantName} =`
  const declarationIndex = source.indexOf(marker)
  if (declarationIndex < 0)
    throw new Error(`Missing ${constantName} declaration`)
  const start = source.indexOf("[", declarationIndex + marker.length)
  if (start < 0) throw new Error(`Missing ${constantName} array literal`)

  let blockComment = false
  let depth = 0
  let escaped = false
  let lineComment = false
  let quote = null
  for (let index = start; index < source.length; index += 1) {
    const character = source[index]
    const next = source[index + 1]
    if (lineComment) {
      if (character === "\n") lineComment = false
      continue
    }
    if (blockComment) {
      if (character === "*" && next === "/") {
        blockComment = false
        index += 1
      }
      continue
    }
    if (quote) {
      if (escaped) escaped = false
      else if (character === "\\") escaped = true
      else if (character === quote) quote = null
      continue
    }
    if (character === "/" && next === "/") {
      lineComment = true
      index += 1
      continue
    }
    if (character === "/" && next === "*") {
      blockComment = true
      index += 1
      continue
    }
    if (character === '"' || character === "'" || character === "`") {
      quote = character
      continue
    }
    if (character === "[") depth += 1
    if (character === "]") {
      depth -= 1
      if (depth === 0) {
        const literal = source.slice(start, index + 1)
        const value = vm.runInNewContext(`(${literal})`, Object.create(null), {
          timeout: 1_000,
        })
        return JSON.parse(JSON.stringify(value))
      }
    }
  }
  throw new Error(`Unterminated ${constantName} array literal`)
}

function setPath(object, dottedPath, value) {
  const parts = dottedPath.split(".")
  let cursor = object
  for (const part of parts.slice(0, -1)) {
    if (!isPlainObject(cursor[part])) cursor[part] = {}
    cursor = cursor[part]
  }
  cursor[parts.at(-1)] = value
}

function getPath(object, dottedPath) {
  return dottedPath.split(".").reduce((value, key) => value?.[key], object)
}

export function flattenLeaves(value, prefix = "", output = new Map()) {
  if (Array.isArray(value)) {
    if (value.length === 0) output.set(prefix, "array")
    else
      value.forEach((entry, index) =>
        flattenLeaves(entry, `${prefix}.${index}`, output),
      )
    return output
  }
  if (isPlainObject(value)) {
    const entries = Object.entries(value)
    if (entries.length === 0) output.set(prefix, "object")
    else {
      for (const [key, entry] of entries) {
        flattenLeaves(entry, prefix ? `${prefix}.${key}` : key, output)
      }
    }
    return output
  }
  output.set(prefix, value === null ? "null" : typeof value)
  return output
}

function buildMessages() {
  const sourceDuplicatesRepaired = []
  const messages = {}
  for (const locale of LOCALE_CODES) {
    const filename = `locales/${locale}.json`
    const parsed = parseJsonRejectDuplicates(readText(filename), {
      allowedMergePaths: locale === "ar" ? ["products.mobile"] : [],
      filename,
    })
    messages[locale] = parsed.value
    sourceDuplicatesRepaired.push(
      ...parsed.duplicates.map((key) => `${locale}:${key}`),
    )
    for (const [key, value] of Object.entries(
      UI_MESSAGE_ADDITIONS[locale] ?? {},
    )) {
      if (getPath(messages[locale], key) !== undefined) {
        throw new Error(`UI message repair would overwrite ${locale}:${key}`)
      }
      setPath(messages[locale], key, value)
    }
    for (const [key, value] of Object.entries(
      UI_MESSAGE_OVERRIDES[locale] ?? {},
    )) {
      if (getPath(messages[locale], key) === undefined) {
        throw new Error(`UI message override is missing ${locale}:${key}`)
      }
      setPath(messages[locale], key, value)
    }
  }
  return { messages, sourceDuplicatesRepaired }
}

function toAsciiSlug(value) {
  return value
    .replaceAll("ı", "i")
    .replaceAll("İ", "I")
    .replaceAll("ş", "s")
    .replaceAll("Ş", "S")
    .replaceAll("ğ", "g")
    .replaceAll("Ğ", "G")
    .replaceAll("ç", "c")
    .replaceAll("Ç", "C")
    .replaceAll("ö", "o")
    .replaceAll("Ö", "O")
    .replaceAll("ü", "u")
    .replaceAll("Ü", "U")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/gu, "")
    .toLowerCase()
    .replace(/&/gu, " ve ")
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-|-$/gu, "")
}

function dimensionsForLocale(dimensions, locale) {
  const replacements = {
    en: { "Modüler Takım": "Modular Set", Standart: "Standard" },
    ar: { "Modüler Takım": "مجموعة معيارية", Standart: "قياسي" },
  }
  return Object.fromEntries(
    Object.entries(dimensions).map(([key, value]) => [
      key,
      replacements[locale]?.[value] ?? value,
    ]),
  )
}

function e164FromDisplay(value) {
  const normalized = `+${value.replace(/\D/gu, "")}`
  if (!E164_PATTERN.test(normalized))
    throw new Error(`Invalid E.164 phone derived from ${value}`)
  return normalized
}

function readJpegMetadata(buffer, relativePath) {
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8)
    throw new Error(`${relativePath} is not JPEG data`)
  const startOfFrameMarkers = new Set([
    0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce,
    0xcf,
  ])
  let offset = 2
  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1
      continue
    }
    while (buffer[offset] === 0xff) offset += 1
    const marker = buffer[offset]
    offset += 1
    if (
      marker === 0xd8 ||
      marker === 0xd9 ||
      marker === 0x01 ||
      (marker >= 0xd0 && marker <= 0xd7)
    ) {
      continue
    }
    if (offset + 1 >= buffer.length) break
    const segmentLength = buffer.readUInt16BE(offset)
    if (startOfFrameMarkers.has(marker)) {
      return {
        height: buffer.readUInt16BE(offset + 3),
        width: buffer.readUInt16BE(offset + 5),
      }
    }
    offset += segmentLength
  }
  throw new Error(`Could not read JPEG dimensions for ${relativePath}`)
}

function localMediaAsset(relativePath) {
  const absolutePath = path.join(REPOSITORY_ROOT, ...relativePath.split("/"))
  const buffer = fs.readFileSync(absolutePath)
  const checksumSha256 = crypto
    .createHash("sha256")
    .update(buffer)
    .digest("hex")
  const extension = path.extname(relativePath).toLowerCase()
  if (extension !== ".jpg" && extension !== ".jpeg") {
    throw new Error(`Unsupported product image type: ${relativePath}`)
  }
  const dimensions = readJpegMetadata(buffer, relativePath)
  const basename = path.basename(relativePath, extension)
  const keyStem = toAsciiSlug(basename)
  const version = checksumSha256.slice(0, 12)
  return {
    id: `media-${keyStem}-${version}`,
    kind: "image",
    provider: "r2",
    r2Key: `products/${keyStem}.${version}.jpg`,
    cloudflareImageId: null,
    externalUrl: null,
    sourcePath: relativePath,
    mimeType: "image/jpeg",
    width: dimensions.width,
    height: dimensions.height,
    byteSize: buffer.byteLength,
    checksumSha256,
    migrationStatus: "pending-upload",
  }
}

function externalProjectMediaAsset(url) {
  const parsed = new URL(url)
  if (!ALLOWED_EXTERNAL_MEDIA_HOSTS.has(parsed.hostname)) {
    throw new Error(
      `External project media host is not allowlisted: ${parsed.hostname}`,
    )
  }
  const checksum = crypto.createHash("sha256").update(url).digest("hex")
  return {
    id: `media-project-external-${checksum.slice(0, 12)}`,
    kind: "image",
    provider: "external",
    r2Key: null,
    cloudflareImageId: null,
    externalUrl: url,
    sourcePath: null,
    mimeType: null,
    width: null,
    height: null,
    byteSize: null,
    checksumSha256: null,
    migrationStatus:
      "requires-owner-approved-r2-replacement-or-remote-approval",
    healthCheckStatus: "not-run-local-only",
  }
}

function productTranslation(product, locale, recoveredZenitTranslation) {
  const source =
    locale === "tr"
      ? product
      : product.id === "yemek-masasi-zenit"
        ? recoveredZenitTranslation[locale]
        : product.i18n?.[locale]
  if (!source) throw new Error(`Missing ${locale} source for ${product.id}`)
  const dimensions = dimensionsForLocale(product.dimensions, locale)
  return {
    locale,
    title: source.title,
    subtitle: source.subtitle,
    description: source.description,
    widthText: dimensions.width,
    heightText: dimensions.height,
    depthText: dimensions.depth,
    leadTimeText:
      locale === "tr" ? "24 Saat" : locale === "en" ? "24 hours" : "24 ساعة",
    provenance:
      product.id === "yemek-masasi-zenit" && locale !== "tr"
        ? "recovered-from-corrupt-project-product-copy"
        : locale === "tr"
          ? "legacy-turkish-source"
          : "legacy-product-translation",
    dimensionProvenance: "localized-from-authoritative-turkish-dimensions",
  }
}

function localizedAltText(title, locale, viewNumber) {
  if (viewNumber === null) return title
  if (locale === "tr") return `${title} — görünüm ${viewNumber}`
  if (locale === "ar") return `${title} — المنظور ${viewNumber}`
  return `${title} — view ${viewNumber}`
}

function buildUnresolvedOwnerContent(products, projects, stores) {
  const entries = []
  for (const product of products) {
    entries.push({
      recordType: "product",
      recordId: product.id,
      fields: [
        "rating",
        "reviewsCount",
        "inStock",
        "weight",
        "specs",
        "fabrics",
      ],
      disposition: "not-seeded-as-user-facing-facts",
      reason:
        "Legacy-only unused fields require business verification before publication.",
    })
  }
  for (const project of projects) {
    entries.push({
      recordType: "project",
      recordId: project.id,
      fields: [
        "title",
        "category",
        "location",
        "year",
        "scope",
        "client",
        "architect",
        "description",
        "featuredProducts",
      ],
      disposition: "seeded-inactive-with-faithful-translations",
      reason:
        "Audited portfolio content appears illustrative and requires owner verification.",
    })
    entries.push({
      recordType: "project",
      recordId: project.id,
      fields: ["heroImage", "gallery"],
      disposition:
        "external-relationships-preserved-but-project-seeded-inactive",
      reason:
        "Unsplash rights and R2 replacement or explicit remote-asset approval are unresolved.",
    })
  }
  for (const store of stores) {
    entries.push({
      recordType: "store",
      recordId: toAsciiSlug(store.id),
      legacyRecordId: store.id,
      fields: [
        "name",
        "region_type",
        "city",
        "district",
        "address",
        "phone",
        "mobile_phone",
        "latitude",
        "longitude",
      ],
      disposition:
        "seeded-inactive-but-owner-approved-for-temporary-ui-placeholder",
      reason:
        "Owner approved temporary Store Finder testing only; store facts remain unverified and must be replaced or confirmed before production deployment.",
    })
  }
  entries.push({
    recordType: "siteSetting",
    recordId: "contact-settings",
    fields: [
      "primary_phone_display",
      "primary_phone_e164",
      "whatsapp_phone_e164",
      "contact_email",
    ],
    disposition: "seeded-from-audited-source-but-requires-owner-verification",
    reason:
      "The audit requires owner confirmation of public phone and email values.",
  })
  entries.push({
    recordType: "siteSetting",
    recordId: "catalog-url",
    fields: ["value"],
    disposition: "legacy-url-preserved-pending-owner-supplied-r2-document",
    reason:
      "The catalog source file and owner-controlled destination are unresolved.",
  })
  entries.push({
    recordType: "siteMessage",
    recordId: "business-profile-claims",
    fields: [
      "home.about.p1",
      "home.about.p2",
      "home.about.p3",
      "footer.aboutBlurb",
      "meta.home.description",
      "meta.home.keywords",
      "meta.product.description",
      "meta.product.keywords",
      "meta.products.description",
      "meta.products.keywords",
      "home.productsModal.subtitle",
      "product.productsModal.subtitle",
      "products.productsModal.subtitle",
      "home.projectsModal.tag",
      "home.projectsModal.title",
      "home.projectsModal.subtitle",
      "product.projectsModal.tag",
      "product.projectsModal.title",
      "product.projectsModal.subtitle",
      "products.projectsModal.tag",
      "products.projectsModal.title",
      "products.projectsModal.subtitle",
    ],
    disposition:
      "preserved-in-message-files-but-not-verified-as-business-facts",
    reason:
      "About, metadata, product-range, and international portfolio claims exceed the populated catalog or otherwise require owner verification.",
  })
  entries.push({
    recordType: "siteMessage",
    recordId: "certification-claims",
    fields: ["footer.fsc", "footer.iso"],
    disposition:
      "preserved-in-message-files-but-not-verified-as-business-facts",
    reason:
      "FSC and ISO 9001 claims require owner-supplied certification evidence.",
  })
  entries.push({
    recordType: "siteMessage",
    recordId: "factory-and-legal-details",
    fields: [
      "footer.address",
      "footer.hours.weekdays",
      "footer.hours.saturday",
      "footer.hours.sunday",
      "footer.copyright",
      "footer.phone",
      "footer.email",
    ],
    disposition: "preserved-in-message-files-but-requires-owner-verification",
    reason:
      "Factory address, hours, legal entity wording, and public contact details need confirmation.",
  })
  entries.push({
    recordType: "siteMessage",
    recordId: "catalog-claims",
    fields: [
      "home.catalogModal.description",
      "home.catalogModal.button",
      "product.catalogModal.description",
      "product.catalogModal.button",
      "products.catalogModal.description",
      "products.catalogModal.button",
    ],
    disposition: "preserved-in-message-files-but-requires-owner-verification",
    reason:
      "Catalog page count, contents, certifications, size, and source file are not verified in the repository.",
  })
  return entries
}

function buildSeed(messages, sourceHashes) {
  const applicationSource = readText("app.js")
  const productsSource = extractJavaScriptArray(applicationSource, "PRODUCTS")
  const projectsSource = extractJavaScriptArray(applicationSource, "PROJECTS")
  const storesSource = extractJavaScriptArray(readText("stores.js"), "STORES")
  const provincesSource = parseJsonRejectDuplicates(
    readText("turkey-cities.json"),
    {
      filename: "turkey-cities.json",
    },
  ).value

  const corruptedProject = projectsSource.find(
    ({ id }) => id === "proj-grand-hotel-istanbul",
  )
  const recoveredZenitTranslation = corruptedProject?.i18n
  if (!recoveredZenitTranslation?.en || !recoveredZenitTranslation?.ar) {
    throw new Error(
      "The recoverable ZENİT translation copy was not found on the hotel project",
    )
  }

  const categories = CATEGORY_DEFINITIONS.map((definition, sortOrder) => ({
    id: definition.id,
    parentId: definition.parentId,
    sortOrder,
    isActive: true,
  }))
  const categoryTranslations = CATEGORY_DEFINITIONS.flatMap((definition) =>
    LOCALE_CODES.map((locale) => ({
      categoryId: definition.id,
      locale,
      name: getPath(messages[locale], definition.messagePath),
    })),
  )

  const products = productsSource.map((product, sortOrder) => ({
    id: product.id,
    categoryId: PRODUCT_CATEGORY_IDS[product.category],
    rating: null,
    reviewsCount: 0,
    isNew: product.isNew,
    isBestseller: product.isBestseller,
    inStock: product.inStock,
    leadTimeHours: 24,
    sortOrder,
    isActive: true,
  }))
  const productTranslations = productsSource.flatMap((product) =>
    LOCALE_CODES.map((locale) => ({
      productId: product.id,
      ...productTranslation(product, locale, recoveredZenitTranslation),
    })),
  )

  const materialNames = []
  for (const product of productsSource) {
    for (const material of product.materials) {
      if (!materialNames.includes(material)) materialNames.push(material)
    }
  }
  const missingMaterialPolicies = materialNames.filter(
    (name) => !MATERIAL_TRANSLATIONS[name],
  )
  const unusedMaterialPolicies = Object.keys(MATERIAL_TRANSLATIONS).filter(
    (name) => !materialNames.includes(name),
  )
  if (missingMaterialPolicies.length || unusedMaterialPolicies.length) {
    throw new Error(
      `Material translation policy mismatch: missing=${missingMaterialPolicies.join(",")}; unused=${unusedMaterialPolicies.join(",")}`,
    )
  }
  const materials = materialNames.map((name, sortOrder) => ({
    id: toAsciiSlug(name),
    sortOrder,
  }))
  const materialTranslations = materialNames.flatMap((name) => {
    const materialId = toAsciiSlug(name)
    return [
      { materialId, locale: "tr", name, provenance: "legacy-turkish-source" },
      {
        materialId,
        locale: "en",
        name: MATERIAL_TRANSLATIONS[name].en,
        provenance: "faithful-translation-of-turkish-source",
      },
      {
        materialId,
        locale: "ar",
        name: MATERIAL_TRANSLATIONS[name].ar,
        provenance: "faithful-translation-of-turkish-source",
      },
    ]
  })
  const productMaterials = productsSource.flatMap((product) =>
    product.materials.map((material, position) => ({
      productId: product.id,
      materialId: toAsciiSlug(material),
      position,
    })),
  )

  const uniqueProductPaths = [
    ...new Set(productsSource.flatMap(({ gallery }) => gallery)),
  ]
  const localMediaAssets = uniqueProductPaths.map(localMediaAsset)
  const mediaBySource = new Map(
    localMediaAssets.map((asset) => [asset.sourcePath, asset]),
  )
  const productImages = productsSource.flatMap((product) =>
    product.gallery.map((sourcePath, position) => ({
      productId: product.id,
      assetId: mediaBySource.get(sourcePath).id,
      role: position === 0 ? "main" : "gallery",
      position,
    })),
  )

  const uniqueProjectUrls = [
    ...new Set(projectsSource.flatMap(({ gallery }) => gallery)),
  ]
  const projectMediaAssets = uniqueProjectUrls.map(externalProjectMediaAsset)
  const mediaByUrl = new Map(
    projectMediaAssets.map((asset) => [asset.externalUrl, asset]),
  )
  const projectImages = projectsSource.flatMap((project) =>
    project.gallery.map((url, position) => ({
      projectId: project.id,
      assetId: mediaByUrl.get(url).id,
      role: position === 0 ? "hero" : "gallery",
      position,
    })),
  )

  const productById = new Map(products.map((product) => [product.id, product]))
  const mediaAssetTranslations = []
  for (const asset of localMediaAssets) {
    const usages = productImages
      .filter(({ assetId }) => assetId === asset.id)
      .sort(
        (left, right) =>
          Number(right.role === "main") - Number(left.role === "main"),
      )
    const usage = usages[0]
    const product = productById.get(usage.productId)
    for (const locale of LOCALE_CODES) {
      const title = productTranslations.find(
        (translation) =>
          translation.productId === product.id && translation.locale === locale,
      ).title
      mediaAssetTranslations.push({
        assetId: asset.id,
        locale,
        altText: localizedAltText(
          title,
          locale,
          usage.role === "main" ? null : usage.position + 1,
        ),
        provenance: "derived-from-verified-product-media-association",
      })
    }
  }

  const projects = projectsSource.map((project, sortOrder) => ({
    id: project.id,
    year: Number(project.year),
    sortOrder,
    isActive: false,
    activationBlocker: "owner-content-and-media-verification",
  }))
  const projectTranslations = projectsSource.flatMap((project) => {
    const turkish = {
      title: project.title,
      category: project.category,
      location: project.location,
      scope: project.scope,
      client: project.client,
      architect: project.architect,
      description: project.description,
    }
    return [
      {
        projectId: project.id,
        locale: "tr",
        ...turkish,
        provenance: "legacy-turkish-source",
      },
      ...["en", "ar"].map((locale) => ({
        projectId: project.id,
        locale,
        ...PROJECT_TRANSLATIONS[project.id]?.[locale],
        provenance: "faithful-translation-of-turkish-source",
      })),
    ]
  })
  const projectProducts = projectsSource.flatMap((project) =>
    project.featuredProducts.map((productId, position) => ({
      projectId: project.id,
      productId,
      position,
    })),
  )

  const projectById = new Map(
    projectsSource.map((project) => [project.id, project]),
  )
  for (const asset of projectMediaAssets) {
    const usage = projectImages.find(({ assetId }) => assetId === asset.id)
    const project = projectById.get(usage.projectId)
    for (const locale of LOCALE_CODES) {
      const translation = projectTranslations.find(
        (row) => row.projectId === project.id && row.locale === locale,
      )
      mediaAssetTranslations.push({
        assetId: asset.id,
        locale,
        altText: localizedAltText(
          translation.title,
          locale,
          usage.role === "hero" ? null : usage.position + 1,
        ),
        provenance: "derived-from-legacy-project-media-association",
      })
    }
  }

  const provinces = provincesSource.map((province, sortOrder) => ({
    code: String(sortOrder + 1).padStart(2, "0"),
    nameTr: province.city,
    sortOrder,
  }))
  const provinceCodeByName = new Map(
    provinces.map(({ code, nameTr }) => [nameTr, code]),
  )
  const districts = provincesSource.flatMap((province) =>
    province.towns.map((district) => ({
      id: district._id,
      provinceCode: provinceCodeByName.get(province.city),
      nameTr: district.name,
    })),
  )

  const storeIdNormalizations = []
  const stores = storesSource.map((store, sortOrder) => {
    const id = toAsciiSlug(store.id)
    if (id !== store.id)
      storeIdNormalizations.push({ legacyId: store.id, normalizedId: id })
    return {
      id,
      regionType: store.region_type,
      provinceCode:
        store.region_type === "international"
          ? null
          : provinceCodeByName.get(store.city),
      cityName: store.city,
      districtName: store.district,
      phoneDisplay: store.phone,
      phoneE164: e164FromDisplay(store.phone),
      mobileDisplay: store.mobile_phone,
      mobileE164: e164FromDisplay(store.mobile_phone),
      latitude: store.latitude,
      longitude: store.longitude,
      sortOrder,
      isActive: false,
      activationBlocker: "owner-content-verification",
    }
  })
  const storeTranslations = storesSource.flatMap((store) => {
    const storeId = toAsciiSlug(store.id)
    return LOCALE_CODES.map((locale) => ({
      storeId,
      locale,
      name: store.name,
      address: store.address,
      provenance:
        locale === "tr"
          ? "legacy-turkish-source"
          : "proper-name-and-address-source-fallback",
    }))
  })

  return {
    schemaVersion: 1,
    source: {
      auditedCommit: AUDITED_SOURCE_COMMIT,
      extractionMode: "verified-working-tree-source-literals",
      sha256: sourceHashes,
    },
    policies: {
      defaultLocale: "tr",
      requiredLocales: LOCALE_CODES,
      leadTimeHours: 24,
      omitUnverifiedProductPresentationFields: [
        "rating",
        "reviewsCount",
        "inStock",
        "weight",
        "specs",
        "fabrics",
      ],
      projectsAndStoresInactiveUntilOwnerVerification: true,
      mediaUploadsPerformed: false,
      generatedArtifactMayBeAppliedOnlyAfterMigrationAndMediaIntegration: true,
    },
    locales: LOCALES,
    categories,
    categoryTranslations,
    products,
    productTranslations,
    materials,
    materialTranslations,
    productMaterials,
    mediaAssets: [...localMediaAssets, ...projectMediaAssets],
    mediaAssetTranslations,
    productImages,
    projects,
    projectTranslations,
    projectImages,
    projectProducts,
    provinces,
    districts,
    stores,
    storeTranslations,
    siteSettings: [
      { key: "primary_phone_display", value: "+90 552 579 51 51" },
      { key: "primary_phone_e164", value: "+905525795151" },
      { key: "whatsapp_phone_e164", value: "+905525795151" },
      { key: "contact_email", value: "info@sehzademobilya.com.tr" },
      { key: "catalog_label", value: "2026" },
      {
        key: "catalog_url",
        value:
          "https://drive.google.com/uc?export=download&id=17pfNE_z0O2GJWfcDRgI9cZtFGp30CzcU",
      },
    ],
    provenance: {
      storeIdNormalizations,
      zenitTranslationRecoverySource: "proj-grand-hotel-istanbul.i18n",
      projectTranslationPolicy:
        "faithful-translation-of-turkish-source; records remain inactive",
      dimensionPolicy:
        "all locale values derive from authoritative Turkish measurements; only fixed phrases are translated",
      materialPolicy:
        "material entities and translations derive by material position from authoritative Turkish product arrays",
    },
  }
}

function addError(errors, condition, message) {
  if (!condition) errors.push(message)
}

function duplicateValues(values) {
  const seen = new Set()
  const duplicates = new Set()
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value)
    seen.add(value)
  }
  return [...duplicates].sort()
}

function missingPositions(rows) {
  const positions = rows
    .map(({ position }) => position)
    .sort((left, right) => left - right)
  const expected = Array.from({ length: positions.length }, (_, index) => index)
  return JSON.stringify(positions) === JSON.stringify(expected) ? [] : positions
}

export function validateSeed(seed, messages, options = {}) {
  const errors = []
  const sourceProducts =
    options.sourceProducts ??
    extractJavaScriptArray(readText("app.js"), "PRODUCTS")
  const sourceProjects =
    options.sourceProjects ??
    extractJavaScriptArray(readText("app.js"), "PROJECTS")
  const sourceStores =
    options.sourceStores ??
    extractJavaScriptArray(readText("stores.js"), "STORES")

  addError(
    errors,
    sourceProducts.length === 135,
    `Expected 135 source products, got ${sourceProducts.length}`,
  )
  addError(
    errors,
    sourceProjects.length === 3,
    `Expected 3 source projects, got ${sourceProjects.length}`,
  )
  addError(
    errors,
    sourceStores.length === 12,
    `Expected 12 source stores, got ${sourceStores.length}`,
  )
  addError(
    errors,
    seed.provinces.length === 81,
    `Expected 81 provinces, got ${seed.provinces.length}`,
  )
  addError(
    errors,
    seed.products.length === 135,
    `Expected 135 normalized products, got ${seed.products.length}`,
  )
  addError(
    errors,
    seed.projects.length === 3,
    `Expected 3 normalized projects, got ${seed.projects.length}`,
  )
  addError(
    errors,
    seed.stores.length === 12,
    `Expected 12 normalized stores, got ${seed.stores.length}`,
  )
  addError(
    errors,
    seed.categories.length === 12,
    `Expected 12 categories, got ${seed.categories.length}`,
  )

  const sourceCategoryCounts = Object.fromEntries(
    [...new Set(sourceProducts.map(({ category }) => category))]
      .sort((left, right) => left.localeCompare(right, "tr"))
      .map((category) => [
        category,
        sourceProducts.filter((product) => product.category === category)
          .length,
      ]),
  )
  const expectedCategoryCounts = {
    "Genç Odası Takımı": 8,
    Komodin: 8,
    Şifonyer: 8,
    "Çalışma Masası": 8,
    Dolap: 8,
    Sandalyeler: 9,
    "Yemek Masaları": 10,
    "Tekli Ürünler": 31,
    "Yatak Odası": 45,
  }
  addError(
    errors,
    stableJson(sourceCategoryCounts) === stableJson(expectedCategoryCounts),
    `Unexpected source category counts: ${JSON.stringify(sourceCategoryCounts)}`,
  )
  const galleryCardinalityCounts = Object.fromEntries(
    [1, 2, 3, 4, 5].map((size) => [
      size,
      sourceProducts.filter(({ gallery }) => gallery.length === size).length,
    ]),
  )
  addError(
    errors,
    stableJson(galleryCardinalityCounts) ===
      stableJson({ 1: 88, 2: 26, 3: 12, 4: 1, 5: 8 }),
    `Unexpected gallery cardinalities: ${JSON.stringify(galleryCardinalityCounts)}`,
  )

  const idCollections = {
    category: seed.categories.map(({ id }) => id),
    product: seed.products.map(({ id }) => id),
    material: seed.materials.map(({ id }) => id),
    media: seed.mediaAssets.map(({ id }) => id),
    project: seed.projects.map(({ id }) => id),
    store: seed.stores.map(({ id }) => id),
  }
  const duplicateIds = Object.fromEntries(
    Object.entries(idCollections).map(([type, ids]) => [
      type,
      duplicateValues(ids),
    ]),
  )
  const invalidIds = Object.entries(idCollections).flatMap(([type, ids]) =>
    ids
      .filter((id) => !ASCII_SLUG_PATTERN.test(id))
      .map((id) => `${type}:${id}`),
  )
  for (const [type, duplicates] of Object.entries(duplicateIds)) {
    addError(
      errors,
      duplicates.length === 0,
      `Duplicate ${type} IDs: ${duplicates.join(", ")}`,
    )
  }
  addError(
    errors,
    invalidIds.length === 0,
    `Invalid lowercase ASCII IDs: ${invalidIds.join(", ")}`,
  )

  const invalidSortOrders = []
  for (const [type, rows] of [
    ["category", seed.categories],
    ["product", seed.products],
    ["material", seed.materials],
    ["project", seed.projects],
    ["province", seed.provinces],
    ["store", seed.stores],
  ]) {
    const positions = rows.map(({ sortOrder }) => sortOrder)
    const expected = Array.from({ length: rows.length }, (_, index) => index)
    if (stableJson(positions) !== stableJson(expected))
      invalidSortOrders.push(type)
  }
  addError(
    errors,
    invalidSortOrders.length === 0,
    `Invalid sort orders: ${invalidSortOrders.join(", ")}`,
  )

  const categoryIds = new Set(idCollections.category)
  const productIds = new Set(idCollections.product)
  const materialIds = new Set(idCollections.material)
  const mediaIds = new Set(idCollections.media)
  const projectIds = new Set(idCollections.project)
  const provinceCodes = new Set(seed.provinces.map(({ code }) => code))
  const storeIds = new Set(idCollections.store)
  const unresolvedReferences = []
  for (const category of seed.categories) {
    if (category.parentId && !categoryIds.has(category.parentId)) {
      unresolvedReferences.push(`category:${category.id}->${category.parentId}`)
    }
  }
  for (const product of seed.products) {
    if (!categoryIds.has(product.categoryId)) {
      unresolvedReferences.push(
        `product:${product.id}->category:${product.categoryId}`,
      )
    }
  }
  for (const row of seed.productMaterials) {
    if (!productIds.has(row.productId))
      unresolvedReferences.push(`product-material:${row.productId}`)
    if (!materialIds.has(row.materialId))
      unresolvedReferences.push(`product-material:${row.materialId}`)
  }
  for (const row of seed.productImages) {
    if (!productIds.has(row.productId))
      unresolvedReferences.push(`product-image:${row.productId}`)
    if (!mediaIds.has(row.assetId))
      unresolvedReferences.push(`product-image:${row.assetId}`)
  }
  for (const row of seed.projectImages) {
    if (!projectIds.has(row.projectId))
      unresolvedReferences.push(`project-image:${row.projectId}`)
    if (!mediaIds.has(row.assetId))
      unresolvedReferences.push(`project-image:${row.assetId}`)
  }
  for (const row of seed.projectProducts) {
    if (!projectIds.has(row.projectId))
      unresolvedReferences.push(`project-product:${row.projectId}`)
    if (!productIds.has(row.productId))
      unresolvedReferences.push(`project-product:${row.productId}`)
  }
  for (const store of seed.stores) {
    if (store.provinceCode && !provinceCodes.has(store.provinceCode)) {
      unresolvedReferences.push(
        `store:${store.id}->province:${store.provinceCode}`,
      )
    }
  }
  const translationConfigurations = [
    {
      type: "category",
      entities: seed.categories,
      rows: seed.categoryTranslations,
      foreignKey: "categoryId",
      entityIds: categoryIds,
      requiredFields: ["name"],
    },
    {
      type: "product",
      entities: seed.products,
      rows: seed.productTranslations,
      foreignKey: "productId",
      entityIds: productIds,
      requiredFields: [
        "title",
        "subtitle",
        "description",
        "widthText",
        "heightText",
        "depthText",
        "leadTimeText",
      ],
    },
    {
      type: "material",
      entities: seed.materials,
      rows: seed.materialTranslations,
      foreignKey: "materialId",
      entityIds: materialIds,
      requiredFields: ["name"],
    },
    {
      type: "media",
      entities: seed.mediaAssets,
      rows: seed.mediaAssetTranslations,
      foreignKey: "assetId",
      entityIds: mediaIds,
      requiredFields: ["altText"],
    },
    {
      type: "project",
      entities: seed.projects,
      rows: seed.projectTranslations,
      foreignKey: "projectId",
      entityIds: projectIds,
      requiredFields: [
        "title",
        "category",
        "location",
        "scope",
        "client",
        "architect",
        "description",
      ],
    },
    {
      type: "store",
      entities: seed.stores,
      rows: seed.storeTranslations,
      foreignKey: "storeId",
      entityIds: storeIds,
      requiredFields: ["name", "address"],
    },
  ]
  for (const configuration of translationConfigurations) {
    for (const row of configuration.rows) {
      if (!configuration.entityIds.has(row[configuration.foreignKey])) {
        unresolvedReferences.push(
          `${configuration.type}-translation:${row[configuration.foreignKey]}`,
        )
      }
    }
  }
  addError(
    errors,
    unresolvedReferences.length === 0,
    `Unresolved references: ${unresolvedReferences.join(", ")}`,
  )

  const translationCoverage = {}
  const incompleteTranslationFields = []
  for (const configuration of translationConfigurations) {
    const incomplete = configuration.entities
      .filter((entity) => {
        const locales = configuration.rows
          .filter((row) => row[configuration.foreignKey] === entity.id)
          .map(({ locale }) => locale)
          .sort()
        return stableJson(locales) !== stableJson([...LOCALE_CODES].sort())
      })
      .map(({ id }) => id)
    translationCoverage[configuration.type] = {
      entities: configuration.entities.length,
      rows: configuration.rows.length,
      incomplete,
    }
    addError(
      errors,
      incomplete.length === 0,
      `Incomplete ${configuration.type} translations: ${incomplete.join(", ")}`,
    )
    for (const row of configuration.rows) {
      const missing = configuration.requiredFields.filter(
        (field) =>
          typeof row[field] !== "string" || row[field].trim().length === 0,
      )
      if (missing.length) {
        incompleteTranslationFields.push(
          `${configuration.type}:${row[configuration.foreignKey]}:${row.locale}:${missing.join("|")}`,
        )
      }
    }
  }
  addError(
    errors,
    incompleteTranslationFields.length === 0,
    `Empty required translation fields: ${incompleteTranslationFields.join(", ")}`,
  )

  const invalidProductGalleries = []
  const invalidMaterialPositions = []
  for (const product of seed.products) {
    const rows = seed.productImages.filter(
      ({ productId }) => productId === product.id,
    )
    const mains = rows.filter(({ role }) => role === "main")
    if (
      mains.length !== 1 ||
      mains[0]?.position !== 0 ||
      missingPositions(rows).length
    ) {
      invalidProductGalleries.push(product.id)
    }
    const materialRows = seed.productMaterials.filter(
      ({ productId }) => productId === product.id,
    )
    if (
      missingPositions(materialRows).length ||
      duplicateValues(materialRows.map(({ materialId }) => materialId)).length
    ) {
      invalidMaterialPositions.push(product.id)
    }
  }
  const invalidProjectPositions = []
  for (const project of seed.projects) {
    const imageRows = seed.projectImages.filter(
      ({ projectId }) => projectId === project.id,
    )
    const productRows = seed.projectProducts.filter(
      ({ projectId }) => projectId === project.id,
    )
    if (
      imageRows.filter(({ role }) => role === "hero").length !== 1 ||
      imageRows.find(({ role }) => role === "hero")?.position !== 0 ||
      missingPositions(imageRows).length ||
      missingPositions(productRows).length
    ) {
      invalidProjectPositions.push(project.id)
    }
  }
  addError(
    errors,
    invalidProductGalleries.length === 0,
    `Invalid product galleries: ${invalidProductGalleries.join(", ")}`,
  )
  addError(
    errors,
    invalidProjectPositions.length === 0,
    `Invalid project positions: ${invalidProjectPositions.join(", ")}`,
  )
  addError(
    errors,
    invalidMaterialPositions.length === 0,
    `Invalid material positions: ${invalidMaterialPositions.join(", ")}`,
  )

  const invalidPhones = seed.stores.flatMap((store) =>
    [store.phoneE164, store.mobileE164]
      .filter((phone) => !E164_PATTERN.test(phone))
      .map((phone) => `${store.id}:${phone}`),
  )
  const settingPhones = seed.siteSettings
    .filter(({ key }) => key.endsWith("_e164"))
    .filter(({ value }) => !E164_PATTERN.test(value))
    .map(({ key, value }) => `${key}:${value}`)
  invalidPhones.push(...settingPhones)
  addError(
    errors,
    invalidPhones.length === 0,
    `Invalid E.164 phones: ${invalidPhones.join(", ")}`,
  )

  const invalidCoordinates = seed.stores
    .filter(
      ({ latitude, longitude }) =>
        !Number.isFinite(latitude) ||
        latitude < -90 ||
        latitude > 90 ||
        !Number.isFinite(longitude) ||
        longitude < -180 ||
        longitude > 180,
    )
    .map(({ id }) => id)
  addError(
    errors,
    invalidCoordinates.length === 0,
    `Invalid store coordinates: ${invalidCoordinates.join(", ")}`,
  )

  const incorrectLeadTimes = seed.products
    .filter(({ leadTimeHours }) => leadTimeHours !== 24)
    .map(({ id }) => id)
  addError(
    errors,
    incorrectLeadTimes.length === 0,
    `Incorrect lead times: ${incorrectLeadTimes.join(", ")}`,
  )

  const flattened = Object.fromEntries(
    LOCALE_CODES.map((locale) => [locale, flattenLeaves(messages[locale])]),
  )
  const unionKeys = [
    ...new Set(LOCALE_CODES.flatMap((locale) => [...flattened[locale].keys()])),
  ].sort()
  const localeMissing = Object.fromEntries(
    LOCALE_CODES.map((locale) => [
      locale,
      unionKeys.filter((key) => !flattened[locale].has(key)),
    ]),
  )
  const mismatchedTypes = unionKeys.flatMap((key) => {
    const types = Object.fromEntries(
      LOCALE_CODES.map((locale) => [locale, flattened[locale].get(key)]),
    )
    return new Set(Object.values(types)).size > 1 ? [{ key, types }] : []
  })
  addError(
    errors,
    Object.values(localeMissing).every((missing) => missing.length === 0),
    `Locale key parity failed: ${JSON.stringify(localeMissing)}`,
  )
  addError(
    errors,
    mismatchedTypes.length === 0,
    `Locale type parity failed: ${JSON.stringify(mismatchedTypes)}`,
  )

  const defaultLocales = seed.locales
    .filter(({ isDefault }) => isDefault)
    .map(({ code }) => code)
  addError(
    errors,
    defaultLocales.length === 1,
    `Expected one default locale, got ${defaultLocales.join(",")}`,
  )

  const allProductSourcePaths = new Set(
    extractJavaScriptArray(readText("app.js"), "PRODUCTS").flatMap(
      ({ gallery }) => gallery,
    ),
  )
  const absentAssets = [...allProductSourcePaths].filter(
    (relativePath) =>
      !fs.existsSync(path.join(REPOSITORY_ROOT, ...relativePath.split("/"))),
  )
  const productAssetDirectory = path.join(REPOSITORY_ROOT, "images/urunler")
  const allFiles = fs
    .readdirSync(productAssetDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `images/urunler/${entry.name}`)
  const unlistedInProductData = allFiles
    .filter((relativePath) => !allProductSourcePaths.has(relativePath))
    .sort()
  const globalOrphanProductAssets = unlistedInProductData.filter(
    (relativePath) => {
      const filename = path.basename(relativePath)
      return !readText("index.html").includes(filename)
    },
  )
  addError(
    errors,
    absentAssets.length === 0,
    `Missing product assets: ${absentAssets.join(", ")}`,
  )
  addError(
    errors,
    globalOrphanProductAssets.length === 0,
    `Globally orphaned product assets: ${globalOrphanProductAssets.join(", ")}`,
  )

  const duplicateProductIds = duplicateValues(
    sourceProducts.map(({ id }) => id),
  )
  const requiredProductFields = [
    "id",
    "title",
    "subtitle",
    "category",
    "leadTime",
    "image",
    "gallery",
    "materials",
    "dimensions",
    "description",
  ]
  const missingRequiredProductFields = sourceProducts.flatMap((product) => {
    const missing = requiredProductFields.filter(
      (field) => product[field] === undefined,
    )
    return missing.length ? [{ productId: product.id, fields: missing }] : []
  })
  const invalidFeaturedProducts = sourceProjects.flatMap((project) =>
    project.featuredProducts
      .filter((productId) => !productIds.has(productId))
      .map((productId) => `${project.id}:${productId}`),
  )
  addError(
    errors,
    duplicateProductIds.length === 0,
    `Duplicate source product IDs: ${duplicateProductIds}`,
  )
  addError(
    errors,
    missingRequiredProductFields.length === 0,
    `Missing source product fields: ${JSON.stringify(missingRequiredProductFields)}`,
  )
  addError(
    errors,
    invalidFeaturedProducts.length === 0,
    `Invalid featured products: ${invalidFeaturedProducts.join(", ")}`,
  )

  const localProductMedia = seed.mediaAssets.filter(
    ({ sourcePath }) => sourcePath,
  )
  const externalProjectMedia = seed.mediaAssets.filter(
    ({ provider }) => provider === "external",
  )
  const invalidMediaMetadata = []
  for (const asset of localProductMedia) {
    const absolutePath = path.join(
      REPOSITORY_ROOT,
      ...asset.sourcePath.split("/"),
    )
    if (!fs.existsSync(absolutePath)) {
      invalidMediaMetadata.push(`${asset.id}:missing-source`)
      continue
    }
    const buffer = fs.readFileSync(absolutePath)
    const checksum = crypto.createHash("sha256").update(buffer).digest("hex")
    const dimensions = readJpegMetadata(buffer, asset.sourcePath)
    if (
      asset.provider !== "r2" ||
      !/^[a-z0-9/_-]+(?:\.[a-z0-9]+)+$/u.test(asset.r2Key) ||
      asset.mimeType !== "image/jpeg" ||
      asset.byteSize !== buffer.byteLength ||
      asset.checksumSha256 !== checksum ||
      asset.width !== dimensions.width ||
      asset.height !== dimensions.height
    ) {
      invalidMediaMetadata.push(asset.id)
    }
  }
  for (const asset of externalProjectMedia) {
    try {
      const url = new URL(asset.externalUrl)
      if (!ALLOWED_EXTERNAL_MEDIA_HOSTS.has(url.hostname))
        invalidMediaMetadata.push(asset.id)
    } catch {
      invalidMediaMetadata.push(asset.id)
    }
  }
  addError(
    errors,
    invalidMediaMetadata.length === 0,
    `Invalid media metadata: ${invalidMediaMetadata.join(", ")}`,
  )
  const pendingMediaMigrations = seed.mediaAssets
    .filter(({ migrationStatus }) => migrationStatus !== "verified")
    .map(({ id, migrationStatus }) => ({ id, migrationStatus }))

  return {
    valid: errors.length === 0,
    errors,
    counts: {
      sourceProducts: sourceProducts.length,
      sourceProjects: sourceProjects.length,
      sourceStores: sourceStores.length,
      provinces: seed.provinces.length,
      districts: seed.districts.length,
      categories: seed.categories.length,
      materials: seed.materials.length,
      productMaterialAssociations: seed.productMaterials.length,
      localProductMedia: localProductMedia.length,
      externalProjectMedia: externalProjectMedia.length,
      productImageAssociations: seed.productImages.length,
      projectImageAssociations: seed.projectImages.length,
      projectProductAssociations: seed.projectProducts.length,
    },
    sourceCategoryCounts,
    galleryCardinalityCounts,
    duplicateIds,
    invalidIds,
    invalidSortOrders,
    unresolvedReferences,
    duplicateProductIds,
    missingRequiredProductFields,
    invalidFeaturedProducts,
    absentAssets,
    unlistedInProductData,
    globalOrphanProductAssets,
    invalidProductGalleries,
    invalidProjectPositions,
    invalidMaterialPositions,
    invalidPhones,
    invalidCoordinates,
    invalidMediaMetadata,
    incorrectLeadTimes,
    translationCoverage,
    incompleteTranslationFields,
    localeParity: {
      leafCount: unionKeys.length,
      localeMissing,
      mismatchedTypes,
      duplicateKeys: [],
    },
    pendingMediaMigrations,
    readyForD1Apply: errors.length === 0 && pendingMediaMigrations.length === 0,
  }
}

function sortObjectKeys(value) {
  if (Array.isArray(value)) return value.map(sortObjectKeys)
  if (!isPlainObject(value)) return value
  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .map((key) => [key, sortObjectKeys(value[key])]),
  )
}

export function stableJson(value) {
  return `${JSON.stringify(sortObjectKeys(value), null, 2)}\n`
}

export function buildArtifacts() {
  const sourceHashes = assertAuditedSourceHashes()
  const { messages, sourceDuplicatesRepaired } = buildMessages()
  const seed = buildSeed(messages, sourceHashes)
  const unresolvedOwnerContent = buildUnresolvedOwnerContent(
    extractJavaScriptArray(readText("app.js"), "PRODUCTS"),
    extractJavaScriptArray(readText("app.js"), "PROJECTS"),
    extractJavaScriptArray(readText("stores.js"), "STORES"),
  )
  const validationReport = validateSeed(seed, messages)
  validationReport.localeParity.sourceDuplicateKeysRepaired =
    sourceDuplicatesRepaired
  validationReport.section15Repairs = [
    "Recovered English and Arabic ZENİT product text from the product copy misplaced on proj-grand-hotel-istanbul.",
    "Derived complete localized dimensions for all 59 products from authoritative Turkish dimensions.",
    "Normalized lead_time_hours to 24 and supplied tr/en/ar presentation values.",
    "Discarded corrupt project i18n and supplied complete faithful tr/en/ar project rows.",
    "Merged the duplicate Arabic products.mobile objects and reject all duplicate keys in generated JSON.",
    "Added the 11 missing Turkish/English products.* messages and achieved exact key/type parity.",
    "Added owner-approved temporary Store Finder UI labels without changing audited store facts or activation rows.",
    "Normalized localized category and material entities with complete locale rows.",
  ]
  if (!validationReport.valid) {
    throw new Error(
      `Seed validation failed:\n${validationReport.errors.join("\n")}`,
    )
  }

  return {
    files: {
      [path.join(GENERATED_DIRECTORY, "catalog.seed.json")]: stableJson(seed),
      [path.join(GENERATED_DIRECTORY, "unresolved-owner-content.json")]:
        stableJson({
          policy:
            "Store rows remain inactive and are owner-approved only as temporary UI placeholders; their facts must be replaced or confirmed before production deployment. All other entries retain their documented verification requirements.",
          entries: unresolvedOwnerContent,
        }),
      [path.join(GENERATED_DIRECTORY, "validation-report.json")]:
        stableJson(validationReport),
      ...Object.fromEntries(
        LOCALE_CODES.map((locale) => [
          path.join(MESSAGE_DIRECTORY, `${locale}.json`),
          stableJson(messages[locale]),
        ]),
      ),
    },
    messages,
    seed,
    unresolvedOwnerContent,
    validationReport,
  }
}

export function readGeneratedArtifacts() {
  const seedPath = path.join(GENERATED_DIRECTORY, "catalog.seed.json")
  const seed = parseJsonRejectDuplicates(fs.readFileSync(seedPath, "utf8"), {
    filename: path.relative(REPOSITORY_ROOT, seedPath),
  }).value
  const messages = Object.fromEntries(
    LOCALE_CODES.map((locale) => {
      const filename = path.join(MESSAGE_DIRECTORY, `${locale}.json`)
      return [
        locale,
        parseJsonRejectDuplicates(fs.readFileSync(filename, "utf8"), {
          filename: path.relative(REPOSITORY_ROOT, filename),
        }).value,
      ]
    }),
  )
  return { messages, seed }
}
