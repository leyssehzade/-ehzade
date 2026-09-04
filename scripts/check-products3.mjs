import fs from "node:fs"

const text = fs.readFileSync("C:/Users/cinar/Desktop/-ehzade-visual/locales/ar-original.json", "utf8")
const count = (text.match(/"products"/g) || []).length
console.log("Original products count:", count)

const text2 = fs.readFileSync("C:/Users/cinar/Desktop/-ehzade-visual/locales/ar.json", "utf8")
const count2 = (text2.match(/"products"/g) || []).length
console.log("Current products count:", count2)
