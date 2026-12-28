import fs from 'fs'

const id = fs.readdirSync('/input')[0].slice(0, -3)
fs.writeFileSync(
  `/output/${id}.out`,
  fs.readFileSync(`/input/${id}.in`, 'utf8')
    .replace(/[^\n]+/g, row => [...row].reverse().join(''))
    .replace(/[^\n]$/u, '$&\n')
)
