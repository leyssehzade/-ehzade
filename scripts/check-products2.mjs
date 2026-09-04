import fs from "node:fs"

const text = fs.readFileSync("C:/Users/cinar/Desktop/-ehzade-visual/locales/ar-original.json", "utf8")
const matches = [...text.matchAll(/\n\s*"products"\s*:/g)]
console.log("Original products occurrences:", matches.length)

const text2 = fs.readFileSync("C:/Users/cinar/Desktop/-ehzade-visual/locales/ar.json", "utf8")
const matches2 = [...text2.matchAll(/\n\s*"products"\s*:/g)]
console.log("Current products occurrences:", matches2.length)
