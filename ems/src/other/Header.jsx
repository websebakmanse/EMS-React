import React from 'react'

const Header = ({ handleLogOut, data }) => {
  return (
    <div className="flex bg-green-300 p-4 sm:p-5 items-end justify-between shadow-md rounded-b-lg">
      <h1 className="text-2xl font-medium">Hello <br /><span className="text-3xl font-semibold">{data?.firstName || 'Admin'} 👋</span></h1>
      <button className="bg-red-600 hover:bg-red-700 hover:shadow-lg hover:-translate-y-1 transform text-white font-medium px-5 py-2 rounded shadow-sm transition-all duration-300" onClick={handleLogOut}>
        Log Out
      </button>
    </div>
  )
}

export default Header
