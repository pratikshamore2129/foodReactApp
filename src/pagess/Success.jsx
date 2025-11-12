import React, { useEffect } from 'react'
import { PropagateLoader } from 'react-spinners'
import { useState } from 'react'

const Success = () => {
    const [loading, setLoading]=useState(true);

    useEffect(()=>{
        setTimeout(()=>{
            setLoading(false);
        }, 3000)
    },[])
  return (
   
    <>
     <div className='d-flex justify-content-center align-items-center vh-100'>
      
            {
                loading ?(<PropagateLoader color="#117a7b" />):( <div className='text-center'>
          <h2>Order Successful!</h2>
          <p>Your item has been successfully placed.</p>
           </div>)
            }
        
      </div>
    </>
  )
}

export default Success