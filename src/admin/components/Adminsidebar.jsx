
import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaBook, FaCog } from 'react-icons/fa'

function Adminsidebar() {
  return (
    <div className='bg-black text-white min-h-screen p-4'>

      <h2 className='text-xl font-bold text-center mb-8'>
        Admin Panel
      </h2>

      <div className='flex flex-col gap-4'>

        <Link to='/admin' className='flex items-center gap-3 p-3 rounded hover:bg-gray-700'>
          <FaHome />
          Dashboard
        </Link>

        <Link to='/admin/resources' className='flex items-center gap-3 p-3 rounded hover:bg-gray-700'>
          <FaBook />
          Resources
        </Link>

        <Link to='/admin/settings' className='flex items-center gap-3 p-3 rounded hover:bg-gray-700'>
          <FaCog />
          Settings
        </Link>

      </div>

    </div>
  )
}

export default Adminsidebar
