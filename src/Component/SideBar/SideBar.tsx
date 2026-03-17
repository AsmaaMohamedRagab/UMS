import { CgProfile } from 'react-icons/cg'
import { FaUser, FaUsers } from 'react-icons/fa'
import { IoIosLogOut } from 'react-icons/io'
import { MdOutlineHome } from 'react-icons/md'
import { Menu, MenuItem, Sidebar } from 'react-pro-sidebar'
import { Link, useNavigate } from 'react-router-dom'
import { HiOutlineLogin, HiOutlineLogout } from 'react-icons/hi'
import { useContext, useState } from 'react'
import { AuthContext } from '../AuthContext/AuthContext'

export default function SideBar() {
  let {userData}:any=useContext(AuthContext)
  console.log(userData)
  let navigat=useNavigate()
  let [collapse, setcollapse] = useState(false)
  let togaleCollapse = () => {
    setcollapse(!collapse)
  }
  let logOut =()=>{
    navigat("/login")
  }
  return (
    <>
      <div className='vh-100 sidebarcontainer position-fixed'>
        <Sidebar collapsed={collapse} className='vh-100'>
          <div className='d-flex justify-content-between mt-3 mx-2'>
            {collapse ? <h5 className='sidebartitle ps-2 border-warning d-none'>UMS</h5>:<h5 className='sidebartitle ps-2 border-warning'>UMS</h5>}
            {collapse ? <HiOutlineLogout size={25} onClick={togaleCollapse} />: <HiOutlineLogin size={25} onClick={togaleCollapse} />}
          </div>
          <div className='text-center mt-5'>
            <img src={userData?.image} alt="profile" className='rounded-circle m-auto sidebar-image' />
            {collapse ? <h5 className='my-2'>{userData?.firstName} <br /> {userData?.lastName}</h5> : <h5 className='my-2'>{userData?.firstName} {userData?.lastName}</h5>}
            <small className='text-warning'>Admin</small>
          </div>
          <Menu>
            <MenuItem className='sidebar-item' icon={<MdOutlineHome />} component={<Link to="/dashboard" />}>Home</MenuItem>
            <MenuItem className='sidebar-item' icon={<FaUsers />} component={<Link to="/dashboard/userlist" />}>Users</MenuItem>
            <MenuItem className='sidebar-item' icon={<FaUser />} component={<Link to="/dashboard/adduser" />}>Add User</MenuItem>
            <MenuItem className='sidebar-item' icon={<CgProfile />} component={<Link to="/dashboard/profile" />}>Profile</MenuItem>
            <MenuItem className='sidebarlogout sidebar-item' icon={<IoIosLogOut />} onClick={logOut}>LogOut</MenuItem>
          </Menu>
        </Sidebar>
      </div>
    </>


  )
}
