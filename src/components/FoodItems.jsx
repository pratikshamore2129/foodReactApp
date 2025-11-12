import React from "react";

import FoodData from "../Data/FoodData";
import FoodCard from "./FoodCard";
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from "react-redux";
import Navbar from "./Navbar";

const FoodItems = () => {

  const category=useSelector((state)=>state.category.category);
  const search=useSelector((state)=>state.search.search);
  const handleToast =(name)=>{
    toast.success(`added ${name}`);

  
  }
  return (
    <>

      <Toaster
    position="top-center"
     reverseOrder={false}
     />
    
  <div className='container'>
    <div className="row">
      {
        FoodData.filter((food)=>{
          if(category === "All")
          {
              return food.name.toLowerCase().includes(search.toLowerCase());
          }else{
            return category === food.category && food.name.toLowerCase().includes(search.toLowerCase());
          }
        }).map((food)=>{
            return (
          <div key={food.id}  className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4">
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

        );
        })

      }
      {/* {FoodData.map((food) => {
        return (
          <div key={food.id}  className="col-12 col-sm-6 col-md-4 col-lg-4 col-xl-4">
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

        );
      })} */}
      </div>
    </div>
    
    </>
  );
};

export default FoodItems;
