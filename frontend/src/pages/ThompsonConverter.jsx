import { useState } from "react"
import axios from "axios"

function ThompsonConverter(){

const [regex,setRegex] = useState("")
const [result,setResult] = useState(null)
const [loading,setLoading] = useState(false)

const convert = async () => {

if(!regex){
alert("Enter a regex")
return
}

try{

setLoading(true)

const res = await axios.post(
"https://compiler-automata-toolkit.onrender.com",
{regex}
)

setResult(res.data)

}
catch(err){
console.error(err)
alert("Conversion failed")
}

setLoading(false)

}

return(

<div className="container mt-5">

<div className="card shadow p-4">

<h2 className="text-primary text-center mb-4">
Regex → NFA → DFA (Thompson Construction)
</h2>

<input
className="form-control mb-3"
placeholder="Example: (a|b)*abb"
value={regex}
onChange={(e)=>setRegex(e.target.value)}
/>

<button
className="btn btn-success w-100"
onClick={convert}
>
{loading ? "Processing..." : "Convert"}
</button>

{result && (

<div className="mt-4">

{/* NFA TABLE */}

<h4 className="text-center mt-4">
NFA Transitions
</h4>

<table className="table table-bordered text-center">

<thead className="table-dark">
<tr>
<th>From</th>
<th>Symbol</th>
<th>To</th>
</tr>
</thead>

<tbody>

{result.nfa && result.nfa.map((t,i)=>(
<tr key={i}>
<td>{t.from}</td>
<td>{t.symbol}</td>
<td>{t.to}</td>
</tr>
))}

</tbody>

</table>

{/* DFA TABLE */}

<h4 className="text-center mt-4">
DFA Transitions
</h4>

<table className="table table-bordered text-center">

<thead className="table-dark">
<tr>
<th>From</th>
<th>Symbol</th>
<th>To</th>
</tr>
</thead>

<tbody>

{result.dfa && result.dfa.map((t,i)=>(
<tr key={i}>
<td>{t.from}</td>
<td>{t.symbol}</td>
<td>{t.to}</td>
</tr>
))}

</tbody>

</table>

</div>

)}

</div>

</div>

)

}

export default ThompsonConverter
