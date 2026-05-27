import React from 'react'
import Header from '../../other/Header'
import TaskListnumber from '../../other/TaskListnumber'
import TaskList from '../../other/TaskList'

const EmployeeDashboard = ({handleLogOut, data}) => {
  return (
    <div className="h-screen bg-gray-100 overflow-y-auto overflow-x-hidden">
      <div className="sticky top-0 z-50">
        <Header handleLogOut={handleLogOut} data={data} />
      </div>
      <div className="p-4 sm:p-10">
        <TaskListnumber data={data}/>
        <TaskList data={data}/>
      </div>
    </div>
  )
}

export default EmployeeDashboard
