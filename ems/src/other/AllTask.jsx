import React from 'react'

const AllTask = () => {
  return (
    <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-xl mt-8 sm:mt-10 border-t-4 border-green-500">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">All Employees Tasks</h2>
      
      {/* Header Row */}
      <div className="bg-gray-100 py-3 px-5 flex justify-between rounded-lg font-bold text-gray-700 shadow-sm mb-4">
        <h2 className="w-1/3 text-sm sm:text-base">Employee Name</h2>
        <h3 className="w-1/3 text-sm sm:text-base text-center">Task Title</h3>
        <h5 className="w-1/3 text-sm sm:text-base text-right">Status</h5>
      </div>

      {/* Task List Container */}
      <div className="overflow-y-auto max-h-[250px] space-y-3 pr-2">
        
        {/* Task Item 1 */}
        <div className="border border-gray-200 py-3 px-5 flex justify-between items-center rounded-lg hover:shadow-md hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 bg-gray-50 hover:bg-white cursor-pointer">
          <h2 className="w-1/3 text-sm sm:text-base font-semibold text-gray-800">Sebak</h2>
          <h3 className="w-1/3 text-sm sm:text-base text-gray-600 text-center">Make a UI Design</h3>
          <div className="w-1/3 flex justify-end">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-yellow-100 text-yellow-600 border border-yellow-200">Pending</span>
          </div>
        </div>

        {/* Task Item 2 */}
        <div className="border border-gray-200 py-3 px-5 flex justify-between items-center rounded-lg hover:shadow-md hover:border-green-300 transition-all duration-300 hover:-translate-y-1 bg-gray-50 hover:bg-white cursor-pointer">
          <h2 className="w-1/3 text-sm sm:text-base font-semibold text-gray-800">Ankit</h2>
          <h3 className="w-1/3 text-sm sm:text-base text-gray-600 text-center">Fix Database Bug</h3>
          <div className="w-1/3 flex justify-end">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-green-100 text-green-600 border border-green-200">Completed</span>
          </div>
        </div>

        {/* Task Item 3 */}
        <div className="border border-gray-200 py-3 px-5 flex justify-between items-center rounded-lg hover:shadow-md hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 bg-gray-50 hover:bg-white cursor-pointer">
          <h2 className="w-1/3 text-sm sm:text-base font-semibold text-gray-800">Rahul</h2>
          <h3 className="w-1/3 text-sm sm:text-base text-gray-600 text-center">Write Documentation</h3>
          <div className="w-1/3 flex justify-end">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-blue-100 text-blue-600 border border-blue-200">Active</span>
          </div>
        </div>

        {/* Task Item 4 */}
        <div className="border border-gray-200 py-3 px-5 flex justify-between items-center rounded-lg hover:shadow-md hover:border-red-300 transition-all duration-300 hover:-translate-y-1 bg-gray-50 hover:bg-white cursor-pointer">
          <h2 className="w-1/3 text-sm sm:text-base font-semibold text-gray-800">Priya</h2>
          <h3 className="w-1/3 text-sm sm:text-base text-gray-600 text-center">Client Meeting</h3>
          <div className="w-1/3 flex justify-end">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-red-100 text-red-600 border border-red-200">Failed</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AllTask
