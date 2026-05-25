import React, { useEffect, useState } from 'react'
import Login from './components/auth/Login'
import EmployeeDashboard from './components/dashboard/EmployeeDashboard'
import AdminDashboard from './components/dashboard/AdminDashboard'
import {setLocalStorage,getLocalStorage} from './utils/LocalStorage'
import {AuthContext} from './context/AuthProvider'
import { useContext } from 'react'

const App = () => {
 const[user, setUser] = useState(null)
 const authData = useContext(AuthContext)

 useEffect( () => {
  if(authData){
    const loggedinUser = localStorage.getItem('loggedInUser')

    if(loggedinUser){
      setUser(JSON.parse(loggedinUser).role)
    }
   
    }
   
  
 },[authData])

 const handleLogin = (email, password) => {
   if(email === "admin@me.com" && password === "123"){
    setUser('admin')
    localStorage.setItem('loggedInUser', JSON.stringify({role: 'admin'}))
    console.log("Admin logged in")
   }
   else if(authData && authData.employees.some(emp => emp.email === email && emp.password === password)){
    setUser('user')
    localStorage.setItem('loggedInUser', JSON.stringify({role: 'user'}))
    console.log("Employee logged in")
   }
   else{
    alert("Invalid credentials")
   }
 }
 


  return (
  <>
    {!user ? <Login handleLogin={handleLogin} /> : ""}
   {user === 'admin' ? <AdminDashboard /> : (user === 'user' ? <EmployeeDashboard /> : null)}
  </>
  )
}

export default App
