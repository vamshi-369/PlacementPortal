
import MRUHWebsite from "./Pages/LandingPage"
import { Route,Routes,Link } from "react-router-dom"
import Dashboard from "./Pages/dashboard"
import Login from "./Pages/login"
import Register from "./Pages/Register"
function App() {

  return (
    <>

    <Routes>
      <Route path="/" element={<MRUHWebsite/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/register" element={<Register/>}></Route>
      <Route path="/dashboard" element={<Dashboard/>}></Route>

    </Routes>
     
    </>
  )
}

export default App
