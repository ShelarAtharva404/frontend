import { Link } from "react-router-dom"

function Navbar(){

return(

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">

<div className="container">

<Link className="navbar-brand" to="/">
Compiler Toolkit
</Link>

<div>

<ul className="navbar-nav">

<li className="nav-item">
<Link className="nav-link" to="/">Home</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/validator">Token Validator</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/regex">Regex → DFA</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/thompson">
Regex → NFA → DFA
</Link>
</li>

</ul>

</div>

</div>

</nav>

)

}

export default Navbar