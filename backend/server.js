const express = require("express")
const cors = require("cors")

const tokenRoutes = require("./routes/token")
const regexRoutes = require("./routes/regex")
const thompsonRoutes = require("./routes/thompson")
const app = express()

app.use(cors())
app.use(express.json())

app.use("/token", tokenRoutes)
app.use("/thompson", thompsonRoutes)
app.use("/regex", regexRoutes)

app.listen(5000, () => {
    console.log("Server running on port 5000")
})