import fs from "node:fs"
import path from "node:path"
import { buildArtifacts, REPOSITORY_ROOT } from "./seed-pipeline.mjs"

const checkOnly = process.argv.includes("--check")
const { files, validationReport } = buildArtifacts()
const drift = []

for (const [filename, expectedContent] of Object.entries(files)) {
  const relativePath = path
    .relative(REPOSITORY_ROOT, filename)
    .replaceAll("\\", "/")
  if (checkOnly) {
    if (!fs.existsSync(filename)) {
      drift.push(`${relativePath} is missing`)
      continue
    }
    const actualContent = fs.readFileSync(filename, "utf8")
    if (actualContent !== expectedContent)
      drift.push(`${relativePath} is stale`)
  } else {
    fs.mkdirSync(path.dirname(filename), { recursive: true })
    fs.writeFileSync(filename, expectedContent, "utf8")
  }
}

if (drift.length) {
  console.error("Generated data drift detected:")
  for (const entry of drift) console.error(`- ${entry}`)
  console.error("Run npm run data:generate to refresh deterministic artifacts.")
  process.exitCode = 1
} else {
  const action = checkOnly ? "verified" : "generated"
  console.log(
    `Seed artifacts ${action}: ${validationReport.counts.sourceProducts} products, ${validationReport.counts.sourceProjects} projects, ${validationReport.counts.sourceStores} stores, ${validationReport.counts.provinces} provinces.`,
  )
  console.log(
    `Locale parity: ${validationReport.localeParity.leafCount} leaves per locale; no missing keys, duplicate keys, or type mismatches.`,
  )
}
