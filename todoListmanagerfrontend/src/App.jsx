
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Loginpage from './page/loginpage'
import ManagerDashboard from './page/ManagerDashboard'
import EmployeeDashboard from './page/Employeedashboard'
import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (
    <>
      <Routes>
        <Route path='/login' element={<Loginpage />} />
        <Route path='/manager-dashboard' element={<ProtectedRoute allowedRole={"manager"}><ManagerDashboard /></ProtectedRoute>} />
        <Route path='/employee-dashboard' element={<ProtectedRoute allowedRole={"employee"}><EmployeeDashboard /></ProtectedRoute>} />
      </Routes>
    </>
  )

}

export default App
