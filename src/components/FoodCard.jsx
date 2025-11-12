import React from 'react'
import { IoMdStar } from "react-icons/io";
import { AddToCart } from '../Redux/Slices/CartSlice';
import { useDispatch } from 'react-redux';


const FoodCard = ({id, name, price, desc, rating, img, handleToast }) => {
  const dispatch=useDispatch()
  return (
    <>
  
   <div className="card mt-3 " id={id} style={{width: '22rem' , height:'400px'}} >
   <img src={img} className="card-img-top mx-auto my-auto " alt="..."  style={{height:'200px', width:'100%'}} id='imgfood'/>
   <div className="card-body">
    <div className='d-flex  justify-content-between p-2'>
    <h5 className="card-title">{name}</h5>
     <p className="card-text" style={{color:'green', fontWeight:'bold'}}>₹{price}</p>
    </div>
    <p className="card-text">{desc.slice(0,50)}</p>

   <div className='d-flex justify-content-between' >
    <div className='d-flex'>
    <IoMdStar style={{color:'yellow'}}  className='mt-2'/>
    <p className="card-text">{rating}</p>
    </div>
    {/* <a href="#" className="btn btn-success " >Add To Cart</a> */}
    <button onClick={()=>{
    dispatch(AddToCart({id, name, price, rating, img, qty:1})
    );
    handleToast(name)
    }}
     className='btn btn-success'>Add To Cart</button>
    </div>
   </div>
   </div>


    </>
  )
}

export default FoodCard