import React from 'react'
import Navbar from './Navbar'

function Header() {
  return (
    
    <div className='flex flex-col bg-gray-800 text-white pt-21 pb-8 gap-13'>
    <div className='flex justify-around items-center'>
    <h1 className='text-3xl font-semibold'>F<span className='text-red-500'>oo</span>dy Z<span className='text-red-500'>o</span>ne</h1>
    <input className='border-1 border-[#FF0909] text-white px-5 py-1' type="text" placeholder='Search Food....'/>
    </div>
    <Navbar/>
    </div>
    
  )
}

export default Header
