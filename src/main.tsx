import { createRoot } from 'react-dom/client'
import './../node_modules/bootstrap/dist/css/bootstrap.min.css'
import './../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import './index.css'
import App from './App.tsx'
import AuthContextProvider from './Component/AuthContext/AuthContext.tsx'
import UserContextProvider from './Component/UsersContext/UsersContex.tsx'

createRoot(document.getElementById('root')!).render(
  <AuthContextProvider>
    <UserContextProvider>
      <App />
    </UserContextProvider>
  </AuthContextProvider>
)
