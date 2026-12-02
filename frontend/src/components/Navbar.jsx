import React from 'react'

const Navbar = () => {
  return (
    <header className="max-w-screen mx-auto h-20 
        flex items-center justify-between px-8
        border-b-2 border-gray-300">

        <h1 className="text-3xl font-medium">
          Brainly
        </h1>

        <button className="text-xl hover:text-white">
          Logout
        </button>

      </header>
  )
}

export default Navbar
