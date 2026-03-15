import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import TokenValidator from "./pages/TokenValidator"
import RegexToDFA from "./pages/RegexToDFA"
import ThompsonConverter from "./pages/ThompsonConverter"
function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>} />

<Route path="/validator" element={<TokenValidator/>} />

<Route path="/regex" element={<RegexToDFA/>} />

<Route path="/thompson" element={<ThompsonConverter/>}/>

</Routes>

</BrowserRouter>

)

}

export default App