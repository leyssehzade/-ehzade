import fs from "node:fs"
import path from "node:path"
import {
  GENERATED_DIRECTORY,
  parseJsonRejectDuplicates,
  readGeneratedArtifacts,
  REPOSITORY_ROOT,
  stableJson,
  validateSeed,
} from "./seed-pipeline.mjs"

const { messages, seed } = readGeneratedArtifacts()
const report = validateSeed(seed, messages)
const generatedReportPath = path.join(
  GENERATED_DIRECTORY,
  "validation-report.json",
)
const committedReport = parseJsonRejectDuplicates(
  fs.readFileSync(generatedReportPath, "utf8"),
  {
    filename: path.relative(REPOSITORY_ROOT, generatedReportPath),
  },
).value

// The generation report also records repaired source defects; compare the independently
// reproducible validation portion while leaving those generation-only notes intact.
const comparableCommittedReport = {
  ...committedReport,
  localeParity: {
    ...committedReport.localeParity,
    sourceDuplicateKeysRepaired: undefined,
  },
  section15Repairs: undefined,
}
const comparableReport = {
  ...report,
  localeParity: {
    ...report.localeParity,
    sourceDuplicateKeysRepaired: undefined,
  },
  section15Repairs: undefined,
}

if (!report.valid) {
  console.error(report.errors.join("\n"))
  process.exitCode = 1
} else if (
  stableJson(comparableCommittedReport) !== stableJson(comparableReport)
) {
  console.error(
    `${path.relative(REPOSITORY_ROOT, generatedReportPath)} does not match independent validation.`,
  )
  process.exitCode = 1
} else {
  console.log("Seed integrity validation passed.")
  console.log(JSON.stringify(report.counts, null, 2))
  console.log(`Unresolved references: ${report.unresolvedReferences.length}`)
  console.log(
    `Pending local-only media migrations: ${report.pendingMediaMigrations.length}`,
  )
}
