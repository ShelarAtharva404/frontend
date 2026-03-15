const express = require("express")
const router = express.Router()

const { isIdentifier, isInteger, isFloat } = require("../automata/dfaValidator")

router.post("/validate", (req, res) => {

    const { token, type } = req.body

    let result = false

    if(type === "identifier") result = isIdentifier(token)
    if(type === "integer") result = isInteger(token)
    if(type === "float") result = isFloat(token)

    res.json({
        valid: result
    })
})

module.exports = router