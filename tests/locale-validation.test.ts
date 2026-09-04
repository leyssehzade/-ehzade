import { readFileSync } from "node:fs"
import path from "node:path"

import { describe, expect, it } from "vitest"

import {
  formatValidationReport,
  parseJsonDocument,
  validateLocaleDocuments,
  type ValidationCategory,
} from "../lib/validation"

function result(
  report: ReturnType<typeof validateLocaleDocuments>,
  category: ValidationCategory,
) {
  return report.results.find((entry) => entry.category === category)
}

describe("locale validation", () => {
  it("accepts identical flattened key sets and leaf types", () => {
    const report = validateLocaleDocuments({
      tr: '{"header":{"home":"Ana Sayfa"},"items":["bir"]}',
      en: '{"header":{"home":"Home"},"items":["one"]}',
      ar: '{"header":{"home":"الرئيسية"},"items":["واحد"]}',
    })

    expect(report.ok).toBe(true)
    expect(result(report, "duplicate_json_object_keys")?.status).toBe("pass")
    expect(result(report, "locale_flattened_key_parity")?.status).toBe("pass")
    expect(result(report, "locale_leaf_type_parity")?.status).toBe("pass")
  })

  it("rejects duplicate keys before JSON parsing can hide them", () => {
    const parsed = parseJsonDocument(
      '{"products":{"mobile":{"first":true},"mobile":{"second":true}}}',
      "ar",
    )

    expect(parsed.value).toEqual({
      products: { mobile: { second: true } },
    })
    expect(parsed.duplicateKeys).toEqual([
      { document: "ar", objectPath: "$.products", key: "mobile" },
    ])
  })

  it("distinguishes missing flattened keys from leaf-type mismatches", () => {
    const report = validateLocaleDocuments({
      tr: '{"shared":{"title":"Başlık","count":1}}',
      en: '{"shared":{"title":"Title","count":"one"}}',
      ar: '{"shared":{"title":"عنوان"}}',
    })

    expect(result(report, "locale_flattened_key_parity")?.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: "ar.shared.count" }),
      ]),
    )
    expect(result(report, "locale_leaf_type_parity")?.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: "en.shared.count" }),
      ]),
    )
  })

  it("reports malformed JSON as a named failure", () => {
    const report = validateLocaleDocuments({
      tr: "{}",
      en: "{}",
      ar: '{"broken":}',
    })

    expect(result(report, "duplicate_json_object_keys")?.issues[0]?.code).toBe(
      "invalid_json_document",
    )
  })

  it("prints clean categories explicitly and marks unsupplied validators NOT RUN", () => {
    const output = formatValidationReport(
      validateLocaleDocuments({ tr: "{}", en: "{}", ar: "{}" }),
    )

    expect(output).toContain("[PASS] Duplicate JSON/object keys: 0 errors")
    expect(output).toContain("[PASS] Locale flattened-key parity: 0 errors")
    expect(output).toContain("[NOT RUN] Expected entity counts: 0 errors")
  })

  it("detects the audited Arabic duplicate and locale parity gaps", () => {
    const localeDirectory = path.join(process.cwd(), "locales")
    const report = validateLocaleDocuments({
      tr: readFileSync(path.join(localeDirectory, "tr.json"), "utf8"),
      en: readFileSync(path.join(localeDirectory, "en.json"), "utf8"),
      ar: readFileSync(path.join(localeDirectory, "ar.json"), "utf8"),
    })
    const duplicates =
      result(report, "duplicate_json_object_keys")?.issues ?? []
    const missingKeys =
      result(report, "locale_flattened_key_parity")?.issues ?? []

    expect(duplicates).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          path: "ar$.products",
          message: expect.stringContaining('"mobile"'),
        }),
      ]),
    )
    // Section 15.3 says 25 Arabic gaps, but its exact enumerated list contains
    // 24. Together with 11 Arabic-only keys missing from two locales, the
    // audited files correctly produce 46 per-locale missing-key issues.
    expect(missingKeys).toHaveLength(46)
    expect(result(report, "locale_leaf_type_parity")?.issues).toHaveLength(0)
  })
})
