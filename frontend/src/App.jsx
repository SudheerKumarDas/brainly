import { BrowserRouter } from 'react-router-dom'

import AppRoutes from './routes/AppRoutes.jsx'
import Register from './features/auth/Register.jsx'

import './App.css'
import Login from './features/auth/Login.jsx'

function App() {

  return (
    <BrowserRouter>
      <AppRoutes/>
      <Register />
      <Login />
    </BrowserRouter>
  )
}

export default App
