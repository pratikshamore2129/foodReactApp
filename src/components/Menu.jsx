import React from 'react'
import Navbar from './Navbar';
import CategoryMenu from './CategoryMenu';
import FoodItems from './FoodItems';
import Cart from './Cart';
import Footer from './Footer'

const Menu = () => {
  return (
    <>
    <Navbar/>
    <CategoryMenu/>
    <FoodItems/>
    <Cart/>
    <Footer/>
    </>
  )
}

export default Menu