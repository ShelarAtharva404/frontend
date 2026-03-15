class State {
    constructor() {
        this.edges = []
        this.epsilon = []
    }
}

class NFA {
    constructor(start, accept) {
        this.start = start
        this.accept = accept
    }
}

function symbolNFA(symbol) {
    const start = new State()
    const accept = new State()

    start.edges.push({ symbol, state: accept })

    return new NFA(start, accept)
}

function concat(nfa1, nfa2) {
    nfa1.accept.epsilon.push(nfa2.start)
    return new NFA(nfa1.start, nfa2.accept)
}

function union(nfa1, nfa2) {
    const start = new State()
    const accept = new State()

    start.epsilon.push(nfa1.start)
    start.epsilon.push(nfa2.start)

    nfa1.accept.epsilon.push(accept)
    nfa2.accept.epsilon.push(accept)

    return new NFA(start, accept)
}

function star(nfa) {
    const start = new State()
    const accept = new State()

    start.epsilon.push(nfa.start)
    start.epsilon.push(accept)

    nfa.accept.epsilon.push(nfa.start)
    nfa.accept.epsilon.push(accept)

    return new NFA(start, accept)
}

function regexToPostfix(regex) {

    const precedence = { '|':1, '.':2, '*':3 }
    let output = ""
    let stack = []

    for(let char of regex){

        if(/[a-z]/.test(char)){
            output += char
        }

        else if(char === '('){
            stack.push(char)
        }

        else if(char === ')'){
            while(stack[stack.length-1] !== '('){
                output += stack.pop()
            }
            stack.pop()
        }

        else{
            while(stack.length &&
                precedence[stack[stack.length-1]] >= precedence[char]){
                output += stack.pop()
            }
            stack.push(char)
        }

    }

    while(stack.length){
        output += stack.pop()
    }

    return output
}

function buildNFA(postfix){

    const stack = []

    for(let char of postfix){

        if(/[a-z]/.test(char)){
            stack.push(symbolNFA(char))
        }

        else if(char === '.'){
            const nfa2 = stack.pop()
            const nfa1 = stack.pop()
            stack.push(concat(nfa1,nfa2))
        }

        else if(char === '|'){
            const nfa2 = stack.pop()
            const nfa1 = stack.pop()
            stack.push(union(nfa1,nfa2))
        }

        else if(char === '*'){
            const nfa = stack.pop()
            stack.push(star(nfa))
        }
    }

    return stack.pop()
}

function traverseNFA(nfa){

    const visited = new Set()
    const transitions = []
    let id = 0

    const stateMap = new Map()

    function getId(state){
        if(!stateMap.has(state)){
            stateMap.set(state,"q"+id++)
        }
        return stateMap.get(state)
    }

    function dfs(state){

        if(visited.has(state)) return
        visited.add(state)

        const from = getId(state)

        state.edges.forEach(edge=>{
            const to = getId(edge.state)

            transitions.push({
                from,
                symbol: edge.symbol,
                to
            })

            dfs(edge.state)
        })

        state.epsilon.forEach(next=>{
            const to = getId(next)

            transitions.push({
                from,
                symbol: "ε",
                to
            })

            dfs(next)
        })
    }

    dfs(nfa.start)

    return transitions
}

function thompson(regex){

    const postfix = regexToPostfix(regex)
    const nfa = buildNFA(postfix)
    const transitions = traverseNFA(nfa)

    return transitions
}

module.exports = { thompson }