import { useState } from "react"
import axios from "axios"

function TokenValidator(){

const [token,setToken] = useState("")
const [type,setType] = useState("identifier")
const [result,setResult] = useState("")

const validate = async () => {

const res = await axios.post("http://localhost:5000/token/validate",{
token,
type
})

setResult(res.data.valid ? "Valid Token" : "Invalid Token")

}

return(

<div className="container mt-5">

<div className="card p-4 shadow">

<h2 className="text-primary mb-3">
Token Validator
</h2>

<input
className="form-control mb-3"
placeholder="Enter Token"
onChange={(e)=>setToken(e.target.value)}
/>

<select
className="form-select mb-3"
onChange={(e)=>setType(e.target.value)}
>

<option value="identifier">Identifier</option>
<option value="integer">Integer</option>
<option value="float">Float</option>

</select>

<button
className="btn btn-primary"
onClick={validate}
>

Validate

</button>

<h4 className="mt-3">
{result}
</h4>

</div>

</div>

)

}

export default TokenValidator