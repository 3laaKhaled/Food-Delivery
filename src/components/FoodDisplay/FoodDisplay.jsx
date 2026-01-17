import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category }) => {

  const { food_list } = useContext(StoreContext)

  return (
    <section className='mt-10' id='food-display'>
      <h2 className='text-2xl md:text-3xl font-semibold'>Top dishes near you</h2>
      <div className='mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {
          food_list.map((item , index) => {
            if (category === "All" || category === item.category) {
              return <FoodItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} description={item.description} />
            }
          })
        }
      </div>
    </section>
  )
}

export default FoodDisplay