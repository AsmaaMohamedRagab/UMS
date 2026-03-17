import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Authlayout from './Component/AuthLayout/Authlayout'
import NotFound from './Component/NotFound/NotFound'
import MasterLayout from './Component/MasterLayout/MasterLayout'
import Home from './Component/Home/Home'
import UsersList from './Component/UsersList/UsersList'
import Addusers from './Component/Addusers/Addusers'
import Profile from './Component/Profile/Profile'
import Login from './Component/Login/Login'
import { ToastContainer } from 'react-toastify'


function App() {
  const routes = createBrowserRouter([
    {
      path: '/',
      element: <Authlayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Login /> },
        { path: 'login', element: <Login /> }
      ]
    },
    {
      path: 'dashboard',
      element: <MasterLayout />,
      errorElement: <NotFound />,
      children:
        [
          { index: true, element: <Home /> },
          { path: 'home', element: <Home /> },
          { path: 'userlist', element: <UsersList /> },
          { path: 'adduser', element: <Addusers /> },
          { path: 'profile', element: <Profile /> }
        ]
    }
  ])
  return (
    <>
      <ToastContainer />
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
