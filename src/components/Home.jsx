import React from 'react'
import Navbar from './Navbar'
import CategoryMenu from './CategoryMenu'
import FoodCard from './FoodCard'
import FoodItems from './FoodItems'
import Cart from './Cart'
import Hero from './Hero'
import Footer from './Footer'
import Login from '../pagess/Login'
import FoodItemHome from './FoodItemHome'

const Home = () => {
  return (
    <>
    <Navbar/>
   <Hero/>
   <h4 style={{paddingLeft:'80px' , fontWeight:'bold', fontSize:'40px'}}> Find Best Items for you...</h4>
    <FoodItemHome/>
     <Footer/>
    </>
  )
}

export default Home