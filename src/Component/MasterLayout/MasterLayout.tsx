import SideBar from '../SideBar/SideBar'
import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar'

export default function MasterLayout() {
  return (
    <>
      <div className="d-flex">
        <SideBar />
        <div className="w-100 main-content">
          <NavBar />
          <div className='page-content'>
            <Outlet />
          </div>
        </div>
      </div>

    </>
  )
}
