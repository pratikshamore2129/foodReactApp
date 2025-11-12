import React, { useEffect, useState } from 'react';
import FoodData from '../Data/FoodData';
import { useDispatch, useSelector } from 'react-redux';
import { setCategory } from '../Redux/Slices/CategorySlice';

const CategoryMenu = () => {
   const [categories, setCategories]=useState([])

   const listUniqueCategories=()=>{

      const uniqueCategories=[...new Set (FoodData.map((food)=>food.category))];
      setCategories(uniqueCategories);
      console.log(uniqueCategories);
   };
  
   useEffect(()=>{
       listUniqueCategories();
   }, []);
  
  const dispatch=useDispatch();
  const selectedCategory=useSelector((state)=>state.category.category);
  return (
    <>
   <div className='container d-flex justify-content-start flex-wrap gap-3 mt-4 mb-3 '>
      <button onClick={()=>dispatch(setCategory("All"))}
        
          type="button" className={`btn btn-primary ${
            selectedCategory === "All" && "bg-success " 
          }`}  id='btn1'>
            All
            </button>
    {
      categories.map((category, index)=>{
        return(
          <button onClick={()=>dispatch(setCategory(category))}
          key={index}
          type="button" className={`btn btn-primary ${selectedCategory === category && "bg-success " 
          }`} id='btn1'>
            {category}
            </button>
        );
      })
    }
 
</div>

    </>
  )
}

export default CategoryMenu