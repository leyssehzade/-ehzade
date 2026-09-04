import fs from "node:fs"

const text = fs.readFileSync("C:/Users/cinar/Desktop/-ehzade-visual/locales/ar.json", "utf8")
const matches = [...text.matchAll(/\n\s*"products"\s*:/g)]
console.log("products occurrences:", matches.length)
