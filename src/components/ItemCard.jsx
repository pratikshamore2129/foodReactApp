import React from "react";
import { CiSquareMinus, CiSquarePlus } from "react-icons/ci";
import { AiFillDelete } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { RemoveFromCart, incrementQty, decrementQty } from "../Redux/Slices/CartSlice";
import toast, { Toaster } from 'react-hot-toast';

const ItemCard = ({ id, name, qty, price, img }) => {

  const dispatch=useDispatch()
  return (
    <>
      <div className="shadow d-flex align-items-center p-2 relative">
      
        <img
          src={img}
          alt=""
          style={{ width: "50px", height: "50px", objectFit: "cover" }}
        />


        <div className="ms-3 w-100">
            <div className="d-flex">
          <p className="mb-1"><b>{name}</b></p>
            <AiFillDelete onClick={()=>{dispatch(RemoveFromCart({id, img, name, price, qty}));
            toast(`${name} removed`, {
           icon: '👏',
            });
           }}
            style={{position:'absolute', right:'16px'}}/>
           </div >
          {/* Price and Icons in One Line */}
          <div className="d-flex justify-content-between align-items-center">
            <span style={{ color: "green", fontWeight: "bold" }}>₹{price}</span>
            <div className="d-flex align-items-center gap-1">
              <CiSquareMinus onClick={()=>qty>1 ? dispatch(decrementQty({id})):(qty=0)}
              style={{ cursor: "pointer" }} />
              <span className="mx-1">{qty}</span>
              <CiSquarePlus onClick={()=>
                qty >= 1 ? dispatch(incrementQty({id})):(qty=0)
              }
              style={{ cursor: "pointer" }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ItemCard;
