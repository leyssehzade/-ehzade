import { readFileSync } from "node:fs"
import vm from "node:vm"

function assignedArrayLiteral(source: string, variableName: string): string {
  const assignment = new RegExp(`\\b(?:const|let|var)\\s+${variableName}\\s*=`)
  const match = assignment.exec(source)

  if (!match) {
    throw new Error(`Could not find ${variableName} assignment.`)
  }

  const start = source.indexOf("[", match.index + match[0].length)
  if (start === -1) {
    throw new Error(`Could not find ${variableName} array literal.`)
  }

  let depth = 0
  let quote: string | null = null
  let escaped = false

  for (let index = start; index < source.length; index += 1) {
    const character = source[index]

    if (quote !== null) {
      if (escaped) {
        escaped = false
      } else if (character === "\\") {
        escaped = true
      } else if (character === quote) {
        quote = null
      }
      continue
    }

    if (character === '"' || character === "'" || character === "`") {
      quote = character
    } else if (character === "[") {
      depth += 1
    } else if (character === "]") {
      depth -= 1
      if (depth === 0) {
        return source.slice(start, index + 1)
      }
    }
  }

  throw new Error(`Unterminated ${variableName} array literal.`)
}

export function readLegacyArray<T>(file: string, variableName: string): T[] {
  const source = readFileSync(file, "utf8")
  const literal = assignedArrayLiteral(source, variableName)
  const value: unknown = vm.runInNewContext(
    `(${literal})`,
    Object.create(null),
    {
      timeout: 1_000,
    },
  )

  if (!Array.isArray(value)) {
    throw new TypeError(`${variableName} did not evaluate to an array.`)
  }

  return value as T[]
}
