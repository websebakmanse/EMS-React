import React,{useState} from 'react'

const CreateTaxk = () => {

  const [taskTitle, setTaskTitle] = useState("")
  const [taskDescription, setTaskDescription] = useState("")
  const [taskDate, setTaskDate] = useState("")
  const [assignTo, setAssignTo] = useState("")
  const [category, setCategory] = useState("")

  const handleSubmit = (e) =>{
    e.preventDefault()
    console.log("Form submitted")
    console.log(taskTitle, taskDescription, taskDate, assignTo, category)
     setTaskTitle("")
     setTaskDescription("")
     setTaskDate("")
     setAssignTo("")
     setCategory("")
  }
    return (
        <div className="mt-6 sm:mt-10">
          <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 rounded-2xl shadow-xl flex flex-col md:flex-row gap-8 transition-shadow hover:shadow-2xl duration-300 border-t-4 border-blue-500">
            
            {/* Left Column */}
            <div className="flex-1 space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Task Title</label>
                <input
                  type="text"
                  placeholder="Enter task title"
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Deadline</label>
                <input
                  type="date"
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 text-gray-600"
                  value={taskDate}
                  onChange={(e) => setTaskDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Assign To</label>
                <input 
                  type="text" 
                  placeholder="Employee Name" 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300" 
                  value={assignTo}
                  onChange={(e) => setAssignTo(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <input 
                  type="text" 
                  placeholder="Design, Dev, etc." 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-300" 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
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
                  value={taskDescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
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
