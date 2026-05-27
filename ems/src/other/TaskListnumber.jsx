import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider';

const TaskListnumber = ({data}) => {
  console.log("Data received in TaskListnumber:", data);

  const authData = useContext(AuthContext)
  console.log(authData)

  return (
   <>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6 sm:mt-10 p-2">
      <div className="rounded-xl py-6 px-4 sm:px-9 bg-blue-400 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
        <h2 className="text-3xl font-semibold text-white">{data?.taskCounts?.newTask || 0}</h2>
        <h3 className="text-lg sm:text-xl font-medium text-white">New Task</h3>
      </div>
      <div className="rounded-xl py-6 px-4 sm:px-9 bg-green-400 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
        <h2 className="text-3xl font-semibold text-white">{data?.taskCounts?.completed || 0}</h2>
        <h3 className="text-lg sm:text-xl font-medium text-white">Completed Task</h3>
      </div>
      <div className="rounded-xl py-6 px-4 sm:px-9 bg-yellow-400 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
        <h2 className="text-3xl font-semibold text-white">{data?.taskCounts?.active || 0}</h2>
        <h3 className="text-lg sm:text-xl font-medium text-white">Active Task</h3>
      </div>
      <div className="rounded-xl py-6 px-4 sm:px-9 bg-red-400 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
        <h2 className="text-3xl font-semibold text-white">{data?.taskCounts?.failed || 0}</h2>
        <h3 className="text-lg sm:text-xl font-medium text-white">Failed Task</h3>
      </div>
    </div>
   </>
  )
}

export default TaskListnumber
