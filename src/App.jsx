import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Navbar from "./components/NavBar";
import Mainlayout from "./layouts/Mainlayout";


export default function () {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element ={<Mainlayout/>}>
            <Route index  element={<Home />} />
            <Route path="Login" element={<Login />} />
            <Route path="About" element={<About />} />
          
          </Route>
            <Route path="*" element={<NotFound />} />

          

        </Routes>



      </BrowserRouter>



    </div>
  )
}
