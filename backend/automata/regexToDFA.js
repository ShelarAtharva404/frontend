function convertRegex(regex){

const states = []
const transitions = []

let stateCount = 0

function newState(){
    return "q" + stateCount++
}

let current = newState()
states.push(current)

for(let i=0;i<regex.length;i++){

    const char = regex[i]

    // ignore regex syntax characters
    if(char === '(' || char === ')'){
        continue
    }

    // handle alphabet characters only
    if(/[a-z]/.test(char)){

        const next = newState()
        states.push(next)

        transitions.push({
            from: current,
            symbol: char,
            to: next
        })

        current = next
    }

    // Kleene star
    else if(char === "*"){

        transitions.push({
            from: current,
            symbol: regex[i-1],
            to: current
        })

    }

    // union operator
    else if(char === "|"){

        const nextSymbol = regex[i+1]

        if(/[a-z]/.test(nextSymbol)){

            const next = newState()
            states.push(next)

            transitions.push({
                from: current,
                symbol: nextSymbol,
                to: next
            })
        }
    }

}

return {
    states,
    transitions
}

}

module.exports = {convertRegex}