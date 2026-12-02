const fs = require('fs')
const args = process.argv.slice(2)

const data = fs.readFileSync(args[0], 'utf8')

const colors = 'roygbvroygbv'

let program = data.split('\n').shift()
let current = 'r'
let distance = 0
for(let i = 0; i < program.length; i++) {
    const next = program[i]
    const currentIndex = colors.indexOf(current)
    const nextIndex = colors.indexOf(next, currentIndex + 1)
    const travel = nextIndex - currentIndex
    distance += travel
    current = next
}
console.log(`Part 1: ${distance}`)

// Part 2
current = ''
distance = 0

let rearranged = 'r'
while(program.length > 0) {
    let bestColor = ''
    let maxDist = 0
    current = rearranged[rearranged.length - 1]
    'roygbv'.split('').forEach(color => {
        if(!program.includes(color)) return
        const currentIndex = colors.indexOf(current)
        const nextIndex = colors.indexOf(color, currentIndex + 1)
        const travel = nextIndex - currentIndex
        if(travel > maxDist) {
            maxDist = travel
            bestColor = color
        }
    })
    rearranged += bestColor
    program = program.replace(bestColor, '')
    distance += maxDist
}
console.log(`Rearranged program: ${rearranged}`)
console.log(`Part 2: ${distance}`)
