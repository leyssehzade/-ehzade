import fs from "node:fs"

const files = [
  "C:/Users/cinar/Desktop/-ehzade-visual/i18n/messages/tr.json",
  "C:/Users/cinar/Desktop/-ehzade-visual/i18n/messages/en.json",
  "C:/Users/cinar/Desktop/-ehzade-visual/i18n/messages/ar.json",
]

for (const filePath of files) {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"))

  function removeKey(obj, key) {
    if (Array.isArray(obj)) {
      return obj.map((item) => removeKey(item, key))
    }
    if (typeof obj !== "object" || obj === null) {
      return obj
    }
    const result = {}
    for (const [k, v] of Object.entries(obj)) {
      if (k === key) continue
      result[k] = removeKey(v, key)
    }
    return result
  }

  const cleaned = removeKey(data, "storeFinder")
  const newText = JSON.stringify(cleaned, null, 2) + "\n"
  fs.writeFileSync(filePath, newText, "utf8")
  console.log("Updated: " + filePath.split("/").pop())
}
