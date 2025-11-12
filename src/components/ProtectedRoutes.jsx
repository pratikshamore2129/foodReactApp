import React from 'react'
import { useSelector } from 'react-redux'

const ProtectedRoutes = ({element}) => {
      const cartItems= useSelector((state)=>state.cart.cart)

  return cartItems.length>0? element:<navigate to="/"/>
}

export default ProtectedRoutes