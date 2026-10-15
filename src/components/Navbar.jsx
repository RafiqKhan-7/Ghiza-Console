import React from 'react'
import "../App.css"
function Navbar() {
  return (
    <nav className='h-20 px-2 bg-white flex justify-between items-center '>
      <div className='flex flex-wrap gap-2 items-center'>
        <h1>Dashboard</h1>
        <h2 className='text-md   bg-black text-white rounded-xl px-2'>super admin</h2>
      </div>
      <div className='flex justify-between items-center gap-4 '>
        <input className=' hidden lg:block w-60 py-1.5 px-2 border border-gray-200 rounded-md outline-0 bg-gray-50 ' type="text" placeholder='Search orders or customers' />
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-500 text-white font-bold">RK</div>
      </div>
    </nav>
  )
}

export default Navbar