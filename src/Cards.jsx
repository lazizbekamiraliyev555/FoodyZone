import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'
import { PiHandSwipeRight } from 'react-icons/pi'
import { useNavigate } from 'react-router-dom'


function Cards() {
  const [data, setData] = useState([])
  const [error,setError] = useState(null)
  const navigate = useNavigate()


  useEffect(()=>{
    const fetchData = async ()=>{
      try{
        const response = await axios.get("https://dummyjson.com/recipes")
        setData(response.data.recipes)
      }catch(error){
        setError("Something went wrong! Please try again...")
      }
    }
    fetchData()

  },[])

  if(error) return <div>{error}</div>

  return (
    <div className="font-semibold container ">
      <ul className='grid grid-cols-4 gap-5'>
    {data.map((meal) => (
    <li key={meal.id} className='flex flex-col shadow-2xl bg-white p-4 hover:scale-104 transition-duration-100 rounded-2xl'>
      <img src={meal.image} className='size-60' alt="image" />
      <h1>{meal.name.length > 25 ? meal.name.slice(0,25) + "...": meal.name}</h1>
      <div className='flex items-center justify-between'>
        <span>Cuisine:{meal.cuisine}</span>
        <span>Calories:{meal.caloriesPerServing}</span>
        </div>
        
          <div className="flex items-center gap-1">
            <p>Rating:{meal.rating}</p>
          <span className=' text-amber-400'>{meal.rating >  4.5 ? <FaStar/> : <FaStarHalfAlt/>}</span>
          </div>
          <button onClick={()=>navigate(`/meal/${meal.id}`)} className='flex items-center justify-center gap-1 bg-green-400 mt-3 text-green-950 hover:bg-green-500 hover:scale-105 transition-duration-300 rounded-lg'>
            See ingeredients <PiHandSwipeRight/>
          </button>
    </li>
      ))}
      
      </ul>

      
    </div>
  );
}

export default Cards