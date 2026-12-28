import fs from "fs"

const id = fs.readdirSync("/input")[0].replace(".in", "")
let raw = fs.readFileSync(`/input/${id}.in`, "utf8")
if (raw && !raw.endsWith("\n")) raw += "\n"
fs.writeFileSync(`/output/${id}.out`, raw.split("\n").map(text => [...text].reverse().join("")).join("\n"))
