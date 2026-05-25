import React from 'react'

const TaskList = () => {
  return (
   <>
    <div id="tasklist" className="h-[250px] sm:h-[300px] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-5 sm:mt-10">
      {/* Task Card 1 */}
      <div className="flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
        <div className="flex justify-between items-center text-sm text-white">
          <span className="bg-red-600 px-3 py-1 rounded font-semibold">High</span>
          <span className="font-medium">24 May 2026</span>
        </div>
        <h2 className="mt-5 text-2xl font-bold text-white">Make a YouTube Video</h2>
        <p className="text-sm mt-2 text-white/90">
          Record a comprehensive tutorial on React and Tailwind CSS. Ensure audio quality is good and edit the video before uploading.
        </p>
      </div>

      {/* Task Card 2 */}
      <div className="flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
        <div className="flex justify-between items-center text-sm text-white">
          <span className="bg-green-600 px-3 py-1 rounded font-semibold">Medium</span>
          <span className="font-medium">25 May 2026</span>
        </div>
        <h2 className="mt-5 text-2xl font-bold text-white">Design UI Mockups</h2>
        <p className="text-sm mt-2 text-white/90">
          Create wireframes and high-fidelity mockups for the new EMS dashboard using Figma. Share with the team for review.
        </p>
      </div>

      {/* Task Card 3 */}
      <div className="flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
        <div className="flex justify-between items-center text-sm text-white">
          <span className="bg-blue-600 px-3 py-1 rounded font-semibold">Low</span>
          <span className="font-medium">28 May 2026</span>
        </div>
        <h2 className="mt-5 text-2xl font-bold text-white">Update Documentation</h2>
        <p className="text-sm mt-2 text-white/90">
          Review and update the project README file. Add instructions for setting up the local development environment.
        </p>
      </div>

      {/* You can add more cards here similarly to check the horizontal scroll */}
    </div>
   </>
  )
}

export default TaskList
