import { useState } from "react"
import axios from "axios"
import DFAVisualizer from "../components/DFAVisualizer"

function RegexToDFA() {

  const [regex, setRegex] = useState("")
  const [dfa, setDfa] = useState(null)
  const [error, setError] = useState("")

  const convert = async () => {

    if(regex.trim() === ""){
      setError("Please enter a regular expression")
      setDfa(null)
      return
    }

    try{

      const res = await axios.post(
        "http://localhost:5000/regex/convert",
        { regex }
      )

      setDfa(res.data)
      setError("")

    }catch(err){

      setError("Server error. Make sure backend is running.")
      setDfa(null)

    }

  }

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-primary mb-3">
          Regex → DFA Converter
        </h2>

        <p>
          Enter a regular expression and generate the corresponding DFA.
        </p>

        <input
          className="form-control mb-3"
          placeholder="Example: a*, ab, a|b, a(b|c)*"
          value={regex}
          onChange={(e)=>setRegex(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={convert}
        >
          Convert to DFA
        </button>

        {error && (
          <div className="alert alert-danger mt-3">
            {error}
          </div>
        )}

        {dfa && (

          <div className="mt-4">

            <h4 className="text-secondary">
              DFA States
            </h4>

            <ul className="list-group mb-3">

              {dfa.states.map((state)=>(
                <li
                  key={state}
                  className="list-group-item"
                >
                  {state}
                </li>
              ))}

            </ul>

            <h4 className="text-secondary">
              DFA Transitions
            </h4>

            <table className="table table-bordered">

              <thead className="table-dark">
                <tr>
                  <th>From State</th>
                  <th>Symbol</th>
                  <th>To State</th>
                </tr>
              </thead>

              <tbody>

                {dfa.transitions.map((t,index)=>(
                  <tr key={index}>
                    <td>{t.from}</td>
                    <td>{t.symbol}</td>
                    <td>{t.to}</td>
                  </tr>
                ))}

              </tbody>

            </table>
            <h4 className="mt-4">DFA Diagram</h4>

<DFAVisualizer transitions={dfa.transitions} />

          </div>

        )}

      </div>

    </div>

  )

}

export default RegexToDFA