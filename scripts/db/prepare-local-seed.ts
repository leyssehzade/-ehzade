import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"

import {
  createLocalD1SeedSql,
  getSeedReadiness,
} from "../../db/seed/adapter.ts"
import { parseJsonDocument } from "../../lib/validation.ts"

const seedPath = path.resolve("db/seed/generated/catalog.seed.json")
const reportPath = path.resolve("db/seed/generated/validation-report.json")
const outputPath = path.resolve(".wrangler/local-catalog.seed.sql")

const seedDocument = parseJsonDocument(
  await readFile(seedPath, "utf8"),
  seedPath,
)
if (seedDocument.duplicateKeys.length > 0) {
  throw new Error("The deterministic seed contains duplicate JSON keys.")
}

const report = JSON.parse(await readFile(reportPath, "utf8")) as {
  errors?: unknown[]
  readyForD1Apply?: boolean
  valid?: boolean
}
const readiness = getSeedReadiness(report)

if (!readiness.localSeedValidationReady) {
  throw new Error(
    "The deterministic artifact is not ready for local seed validation.",
  )
}
if (readiness.remoteD1ApplyReady) {
  throw new Error(
    "The integration safety boundary expects remote D1 apply readiness to remain false.",
  )
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(
  outputPath,
  createLocalD1SeedSql(
    seedDocument.value as Parameters<typeof createLocalD1SeedSql>[0],
  ),
  "utf8",
)

process.stdout.write(
  [
    `Local seed validation readiness: READY (staged media metadata only)`,
    `Remote/preview D1 apply readiness: BLOCKED (readyForD1Apply=false)`,
    `Local-only SQL: ${path.relative(process.cwd(), outputPath)}`,
  ].join("\n") + "\n",
)
