import React from 'react'
import Header from '../../other/Header'
import TaskListnumber from '../../other/TaskListnumber'
import TaskList from '../../other/TaskList'

const EmployeeDashboard = () => {
  return (
  
     <div className="p-4 sm:p-10 bg-gray-100 h-screen overflow-y-auto overflow-x-hidden">
      <Header/>
      <TaskListnumber/>
      <TaskList/>
     </div>


    
  )
}

export default EmployeeDashboard
