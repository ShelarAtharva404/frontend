function isIdentifier(token) {
    const regex = /^[a-zA-Z_][a-zA-Z0-9_]*$/
    return regex.test(token)
}

function isInteger(token) {
    const regex = /^[0-9]+$/
    return regex.test(token)
}

function isFloat(token) {
    const regex = /^[0-9]+\.[0-9]+$/
    return regex.test(token)
}

module.exports = { isIdentifier, isInteger, isFloat }