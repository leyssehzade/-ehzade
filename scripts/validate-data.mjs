import { readFile } from "node:fs/promises"
import path from "node:path"

import {
  formatValidationReport,
  mergeValidationReports,
  parseJsonDocument,
  validateLocaleDocuments,
  validateSeedManifest,
} from "../lib/validation.ts"
import { SUPPORTED_LOCALES } from "../lib/domain/search.ts"
import {
  adaptCatalogSeedToValidationManifest,
  EXPECTED_VALIDATION_SEED_FINGERPRINT,
  EXPECTED_VALIDATION_SEED_COUNTS,
} from "../db/seed/adapter.ts"

function argumentValue(name) {
  const index = process.argv.indexOf(name)
  return index === -1 ? undefined : process.argv[index + 1]
}

async function readLocaleDocuments(directory) {
  return Object.fromEntries(
    await Promise.all(
      SUPPORTED_LOCALES.map(async (locale) => [
        locale,
        await readFile(path.join(directory, `${locale}.json`), "utf8"),
      ]),
    ),
  )
}

const localesDirectory = path.resolve(
  argumentValue("--locales") ?? "i18n/messages",
)
const manifestPath = path.resolve(
  argumentValue("--manifest") ?? "db/seed/generated/catalog.seed.json",
)
const reports = [
  validateLocaleDocuments(await readLocaleDocuments(localesDirectory)),
]

const parsedManifest = parseJsonDocument(
  await readFile(manifestPath, "utf8"),
  manifestPath,
)
const validationManifest = adaptCatalogSeedToValidationManifest(
  parsedManifest.value,
)
reports.push(
  validateSeedManifest(validationManifest, {
    deterministicBaseline: {
      counts: EXPECTED_VALIDATION_SEED_COUNTS,
      fingerprint: EXPECTED_VALIDATION_SEED_FINGERPRINT,
    },
    duplicateObjectKeys: parsedManifest.duplicateKeys,
    expectedCounts: EXPECTED_VALIDATION_SEED_COUNTS,
  }),
)

const report = mergeValidationReports(...reports)
process.stdout.write(`${formatValidationReport(report)}\n`)

if (!report.ok) {
  process.exitCode = 1
}
