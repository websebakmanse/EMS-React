import React from 'react'

const NewTask = ({data}) => {
  return (
  <div className="flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer flex flex-col">
        <div className="flex justify-between items-center text-sm text-white">
          <span className="bg-blue-600 px-3 py-1 rounded font-semibold">{data.category}</span>
          <span className="font-medium">{data.taskDate}</span>
        </div>
        <h2 className="mt-5 text-2xl font-bold text-white">{data.taskTitle}</h2>
        <p className="text-sm mt-2 text-white/90">
          {data.taskDescription}
        </p>
        <div className="flex justify-between mt-auto pt-4 gap-1 sm:gap-2">
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded text-xs sm:text-sm font-medium transition-colors shadow-sm">Accept Task</button>
        </div>
      </div>
  )
}

export default NewTask
