import fs from "node:fs"

const text = fs.readFileSync("C:/Users/cinar/Desktop/-ehzade-visual/locales/ar.json", "utf8")
const mobileMatches = [...text.matchAll(/"mobile"/g)]
const productsMatches = [...text.matchAll(/"products"/g)]
console.log("mobile occurrences:", mobileMatches.length)
console.log("products occurrences:", productsMatches.length)
