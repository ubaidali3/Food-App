import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchFood } from '../redux/foodSlies'
import Loader from './Loader'
import { useNavigate } from 'react-router-dom'
import { addtofood } from '../redux/AddtoCar'

const FoodCard = ({input}) => {

  const state = useSelector(state => state.food.food)
  const loading = useSelector(state => state.food.loading)


  let foodItems=useSelector(state=>state.addFood.addFood)
  
  const dispatch = useDispatch()
       
 const Navigate =useNavigate()

  useEffect(() => {
    dispatch(fetchFood())
  }, [dispatch])

  const filterFood = state.filter((item) =>
  item.name.toLowerCase().includes(input.toLowerCase())
);




  return (
    <section id='explore' className="p-6">

      <h1 className='text-center text-3xl font-bold mt-4 tracking-[5px]'>
        Explore Food
      </h1>

      {/* LOADER */}
      {loading ? (
        <div className="flex justify-center items-center py-10">
          <Loader />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          
          
          {filterFood.length===0?
          (
            <div className=' flex justify-center mt-10'>
              <h2 className='text-2xl  font-bold text-gray-500'>😔 No Food Found</h2>
            </div>
          ):(  filterFood.map((items)=>{
            const price=items.id*120
            return(
              <div
                key={items.id}
                className='bg-white rounded-xl shadow-md hover:shadow-2xl transition p-4'
              >
  
                <img
                  src={items.image}
                  alt={items.name}
                  className='h-44 w-full object-cover rounded-lg'
                />
  
                <h1 className='mt-2 font-bold text-lg'>
                  {items.name}
                </h1>
                <h4 className='mt-2 text-xl font-bold text-orange-500'>RS {price}</h4>
                
  
                <div className='flex gap-2 mt-4'>
                  <button className='flex-1 bg-gray-900 text-white py-2 rounded-lg hover:bg-black transition'
                  onClick={()=>Navigate(`/FoodDetails/${items.id}`)}
                  >
                    View Recipe 👀
                  </button>
  
                  <button className='flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition'
                  onClick={()=>dispatch(addtofood({...items,price}))}>
                    Add to cart 🛒
                  </button>
                </div>
  
              </div>
            )
           }))}
        

        </div>
      )}

    </section>
  )
}

export default FoodCard