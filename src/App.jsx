import React from 'react'

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Success from './pagess/success'
import ProtectedRoutes from './components/ProtectedRoutes'
import Login from './pagess/Login'
import Cart from './components/Cart'
import AboutUs from './pagess/AboutUs'
import ContactUs from './pagess/ContactUs'
import FoodItems from './components/FoodItems';
import Menu from './components/Menu'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/success" element={<ProtectedRoutes element={<Success/>}/>} />
      <Route path="/login" element={<Login/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/aboutus" element={<AboutUs/>}/>
      <Route path="/contactUs" element={<ContactUs/>}/>
      <Route path="/menu" element={<Menu/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App