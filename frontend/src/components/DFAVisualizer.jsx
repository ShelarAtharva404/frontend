import ReactFlow from "reactflow"
import "reactflow/dist/style.css"

function DFAVisualizer({ transitions }) {

if(!transitions || transitions.length === 0){
return <p>No DFA diagram available</p>
}

const nodes = []
const edges = []

const stateSet = new Set()

transitions.forEach(t => {
stateSet.add(t.from)
stateSet.add(t.to)
})

let i = 0
stateSet.forEach(state => {
nodes.push({
id: state,
data: { label: state },
position: { x: 150 * i, y: 100 }
})
i++
})

transitions.forEach((t,index)=>{
edges.push({
id: "e"+index,
source: t.from,
target: t.to,
label: t.symbol
})
})

return (

<div style={{ height: 300 }}>
<ReactFlow nodes={nodes} edges={edges}/>
</div>

)

}

export default DFAVisualizer