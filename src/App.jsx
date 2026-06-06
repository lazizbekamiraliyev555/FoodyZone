import React from 'react'
import Header from './Header'
import Cards from './Cards'
import Meal from './Meal'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div className='bg-sky-50'>
<Header/>
      <Routes>
      
      <Route path="/" element = {<Cards/>}/>
      <Route path="/meal/:id" element = {<Meal/>}/>
      
      
      </Routes>


    </div>
  )
}

export default App
