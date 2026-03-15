const express = require("express")
const router = express.Router()

const {convertRegex} = require("../automata/regexToDFA")

router.post("/convert",(req,res)=>{

    const {regex} = req.body

    const dfa = convertRegex(regex)

    res.json(dfa)

})

module.exports = router