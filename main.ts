import fs from 'fs'
const id = fs.readdirSync('/input')[0].slice(0, -3)
fs.writeFileSync(`/output/${id}.out`, fs.readFileSync(`/input/${id}.in`, 'utf8')
  .replace(/([^\n]+)\n?/g, (_, line) => [...line].reverse().join('') + '\n'))
