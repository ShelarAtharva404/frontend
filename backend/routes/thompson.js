const express = require("express")
const router = express.Router()

const { thompson } = require("../automata/thompson")

// epsilon closure
function epsilonClosure(states, transitions){

let stack = [...states]
let closure = new Set(states)

while(stack.length){

let state = stack.pop()

transitions.forEach(t => {

if(t.from === state && t.symbol === "ε" && !closure.has(t.to)){

closure.add(t.to)
stack.push(t.to)

}

})

}

return Array.from(closure)

}

// move function
function move(states, symbol, transitions){

let result = new Set()

states.forEach(state => {

transitions.forEach(t => {

if(t.from === state && t.symbol === symbol){
result.add(t.to)
}

})

})

return Array.from(result)

}

// NFA → DFA conversion
function convertNfaToDfa(nfa){

const symbols = [...new Set(nfa.filter(t=>t.symbol !== "ε").map(t=>t.symbol))]

let start = epsilonClosure(["q0"], nfa)

let unmarked = [start]
let visited = []

let dfaTransitions = []

while(unmarked.length){

let current = unmarked.pop()

let name = "{" + current.join(",") + "}"

visited.push(current)

symbols.forEach(symbol => {

let next = move(current, symbol, nfa)

if(next.length){

next = epsilonClosure(next, nfa)

let nextName = "{" + next.join(",") + "}"

dfaTransitions.push({
from: name,
symbol: symbol,
to: nextName
})

if(!visited.some(s => JSON.stringify(s) === JSON.stringify(next))){
unmarked.push(next)
}

}

})

}

return dfaTransitions

}

router.post("/", (req,res)=>{

const regex = req.body.regex

const nfa = thompson(regex)

const dfa = convertNfaToDfa(nfa)

res.json({
nfa,
dfa
})

})

module.exports = router