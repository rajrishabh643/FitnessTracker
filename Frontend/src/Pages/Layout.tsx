import { Outlet } from "react-router-dom"
import SideBar from "../Components/SideBar"
import BottomNav from "../Components/BottomNav"


const Layout = () => {
  return (
    <div className="layout-container flex h-screen">
       <SideBar/>
       <div className="flex-1 overflow-y-auto pb-20">
        <Outlet/>
       </div>
      <BottomNav/>
    </div>
  )
}

export default Layout
