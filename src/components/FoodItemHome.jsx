import React from 'react'
import FoodData from '../Data/FoodData';
import FoodCard from './FoodCard';

const FoodItemHome = ({ handleToast }) => { // also added handleToast as prop if it's not defined inside

  return (
    <>
      <div className='container row'> {/* added 'row' class for grid layout */}
        {
          FoodData.slice(0, 3).map((food) => (
            <div key={food.id} className="col-12 col-sm-6 col-md-4 col-lg-4 col-xl-4">
              <FoodCard
                id={food.id}
                name={food.name}
                price={food.price}
                img={food.img}
                desc={food.desc}
                rating={food.rating}
                handleToast={handleToast}
              />
            </div>
          ))
        }
      </div>
    </>
  )
}

export default FoodItemHome;
