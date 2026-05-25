import React, { useEffect, useState } from 'react'
import Login from './components/auth/Login'
import EmployeeDashboard from './components/dashboard/EmployeeDashboard'
import AdminDashboard from './components/dashboard/AdminDashboard'
import {setLocalStorage,getLocalStorage} from './utils/LocalStorage'

const App = () => {
 const[user, setUser] = useState(null)

 const handleLogin = (email, password) => {
   if(email === "admin@me.com" && password === "123"){
    setUser('admin')
    console.log("Admin logged in")
   }
   else if(email === "user@us.com" && password === "123"){
    setUser('user')
    console.log("Employee logged in")
   }
   else{
    alert("Invalid credentials")
   }
 }
 
  return (
  <>
    {!user ? <Login handleLogin={handleLogin} /> : ""}
    {/* {user === 'admin' ? <AdminDashboard /> : (user === 'user' ? <EmployeeDashboard /> : null)} */}
  </>
  )
}

export default App
