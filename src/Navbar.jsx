 import React from 'react'

function Navbar() {
  return (
    <div>
      <nav className='flex  items-center justify-center gap-3.5'>
        <button className='rounded-sm bg-[#FF4343] px-2 py-1 hover:scale-104 transition-duration-100'>All</button>
        <button className='rounded-sm bg-[#FF4343] px-2 py-1 hover:scale-104 transition-duration-100'>Breakfast</button>
        <button className='rounded-sm bg-[#FF4343] px-2 py-1 hover:scale-104 transition-duration-100'>Lunch</button>
        <button className='rounded-sm bg-[#FF4343] px-2 py-1 hover:scale-104 transition-duration-100'>Dinner</button>
      </nav>
    </div>
  )
}

export default Navbar

