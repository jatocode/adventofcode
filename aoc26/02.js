const fs = require('fs')
const args = process.argv.slice(2)

const data = fs.readFileSync(args[0], 'utf8')

const colors = 'roygbvroygbv'

const program = data.split('\n').shift()
let current = 'r'
let distance = 0
for(let i = 0; i < program.length; i++) {
    const next = program[i]
    const currentIndex = colors.indexOf(current)
    const nextIndex = colors.indexOf(next, currentIndex + 1)
    const travel = nextIndex - currentIndex
    //console.log(`Current: ${current}, Next: ${next}, CurrentIndex: ${currentIndex}, NextIndex: ${nextIndex}, Travel: ${travel}`)
    distance += travel
    current = next
}
console.log(`Part 1: ${distance}`)
