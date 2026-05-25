import React from 'react'

const CreateTaxk = () => {
  return (
        <div className="mt-6 sm:mt-10">
          <form className="bg-white p-6 sm:p-10 rounded-2xl shadow-xl flex flex-col md:flex-row gap-8 transition-shadow hover:shadow-2xl duration-300 border-t-4 border-blue-500">
            
            {/* Left Column */}
            <div className="flex-1 space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Task Title</label>
                <input
                  type="text"
                  placeholder="Enter task title"
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Deadline</label>
                <input
                  type="date"
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 text-gray-600"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Assign To</label>
                <input 
                  type="text" 
                  placeholder="Employee Name" 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300" 
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <input 
                  type="text" 
                  placeholder="Design, Dev, etc." 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300" 
                  required
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex-1 flex flex-col space-y-5">
              <div className="flex-1 flex flex-col">
                <label className="block text-sm font-bold text-gray-700 mb-2">Task Description</label>
                <textarea
                  placeholder="Detailed description of the task..."
                  className="w-full flex-1 min-h-[150px] p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 resize-none"
                  required
                ></textarea>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.02] transform transition-all duration-300">
                Create Task
              </button>
            </div>

          </form>
        </div>
  )
}

export default CreateTaxk
