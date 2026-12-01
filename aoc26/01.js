const fs = require('fs')
const args = process.argv.slice(2)

const data = fs.readFileSync(args[0], 'utf8')
const lines = data.split('\n')

let ids = []
lines.forEach(line => {
    const match = line.match(/(\d+)/)
    const id = match[1]
    if (match) {
        if (!ids[id]) ids[id] = []
        ids[id].push(parseInt(id))
    }
})
const sorted = ids.sort((a, b) => b.length - a.length)
const part1 = sorted[0][0] * sorted[1][0] * sorted[2][0]

const sortedbw = ids.sort((a, b) => a.length - b.length)
const part2 = sortedbw[0][0] * sortedbw[1][0] * sortedbw[2][0]

console.log(`Part 1: ${part1}`)
console.log(`Part 2: ${part2}`)