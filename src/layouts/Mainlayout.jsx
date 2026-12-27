import { Outlet } from "react-router";
import Navbar from "../components/NavBar";

export default function Mainlayout() {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}
