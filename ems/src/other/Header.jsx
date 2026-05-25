import React from 'react'

const Header = () => {
  return (
    <div className="flex p-2 items-end justify-between">
      <h1 className="text-2xl font-medium">Company <br /><span className="text-3xl font-semibold">Name</span></h1>
      <button className="bg-red-600 hover:bg-red-700 hover:shadow-lg hover:-translate-y-1 transform text-white font-medium px-5 py-2 rounded shadow-sm transition-all duration-300">Log Out</button>
    </div>
  )
}

export default Header
