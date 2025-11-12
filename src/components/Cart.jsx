import React from "react";
import "../index.css";
import { IoMdClose } from "react-icons/io";
import ItemCard from "./ItemCard";
import { useSelector } from "react-redux";
import { useState } from "react";
import { BsTranslate } from "react-icons/bs";
import { FaCartShopping } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Cart = () => {

  const [activeCart, setActiveCart] = useState(true);
  

  const cartItems = useSelector((state) => state.cart.cart);

  const totalQty=cartItems.reduce((totalQty, item)=> totalQty + item.qty, 0)

  const totalPrice=cartItems.reduce((total, item)=> total+item.qty* item.price ,0 )
  const navigate=useNavigate();
  console.log(cartItems);
  return (
    <>
      <div
        className={`cart-panel position-fixed bottom-0 end-0 bg-light border-start shadow p-3 
      ${!activeCart ? "hidden" : ""}
      `}>
        <div className="d-flex justify-content-between">
          <h4>My Order</h4>
          <IoMdClose
            onClick={() => setActiveCart(!activeCart)}
            className="close rounded mt-2"
            style={{ border: "1px solid gray", padding: "3px" }}
          />
        </div>

        {
          cartItems.length > 0?
        cartItems.map((food) => {
          return (
            <ItemCard
              key={food.id}
              id={food.id}
              name={food.name}
              price={food.price}
              img={food.img}
              qty={food.qty}
              
            />
          );
        }):<h5 className="justify-content-center" style={{textAlign:"center"}}>Your Cart is empty</h5>
      }

        <div className="position-absolute bottom-0 ">
          <h6>Items :{totalQty}</h6>
          <h6>Total Amount :{totalPrice}</h6>
          <hr />
          <button  onClick={()=>navigate("/success")}
          className="btn btn-success mb-4 btnCheckout">Checkout</button>
        </div>
      </div>
      <FaCartShopping
        onClick={() => setActiveCart(!activeCart)}
        className={`position-fixed bottom-0 end-0 bg-white rounded shadow ${totalQty>0 && "animate-bounce delay-500 transition-all"}`}
        style={{ margin: "20px", fontSize: "40px" }}
      />
    </>
  );
};

export default Cart;
