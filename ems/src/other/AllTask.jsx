import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const AllTask = () => {
  // Context থেকে সব ইউজারের ডেটা নিয়ে আসা হচ্ছে
  const authData = useContext(AuthContext);

  return (
    <div className="bg-white p-5 sm:p-8 rounded-xl mt-6 sm:mt-10 shadow-xl border-t-4 border-green-500">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">All Employees Tasks</h2>
      

      {/* Task List Container */}
      <div className="overflow-y-auto max-h-[250px] sm:max-h-[300px] space-y-2 pr-2">
        
        {/* Header Row (Sticky) */}
        <div className="bg-green-400 mb-3 py-3 px-2 sm:px-4 flex justify-between items-center rounded text-white font-bold shadow-sm sticky top-0 z-10">
          <h2 className="w-1/5 text-center text-xs sm:text-base"><span className="hidden sm:inline">Employee </span>Name</h2>
          <h3 className="w-1/5 text-center text-xs sm:text-base"><span className="hidden sm:inline">New Task</span><span className="sm:hidden">New</span></h3>
          <h5 className="w-1/5 text-center text-xs sm:text-base">Active</h5>
          <h5 className="w-1/5 text-center text-xs sm:text-base"><span className="hidden sm:inline">Completed</span><span className="sm:hidden">Done</span></h5>
          <h5 className="w-1/5 text-center text-xs sm:text-base">Failed</h5>
        </div>

        {authData?.employees?.map((employee, idx) => {
          return (
            <div key={idx} className="border border-green-200 bg-gray-50 hover:bg-green-50 py-3 px-2 sm:px-4 flex justify-between items-center rounded transition-colors duration-300 shadow-sm">
              <h2 className="w-1/5 text-center font-bold text-gray-700 text-xs sm:text-base truncate">{employee.firstName}</h2>
              <h3 className="w-1/5 text-center font-semibold text-blue-600 text-xs sm:text-base">{employee.taskCounts?.newTask || 0}</h3>
              <h5 className="w-1/5 text-center font-semibold text-yellow-500 text-xs sm:text-base">{employee.taskCounts?.active || 0}</h5>
              <h5 className="w-1/5 text-center font-semibold text-green-600 text-xs sm:text-base">{employee.taskCounts?.completed || 0}</h5>
              <h5 className="w-1/5 text-center font-semibold text-red-500 text-xs sm:text-base">{employee.taskCounts?.failed || 0}</h5>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default AllTask
