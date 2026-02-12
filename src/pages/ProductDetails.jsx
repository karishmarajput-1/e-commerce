import React, { useEffect, useState } from 'react'
import { data, useParams } from 'react-router-dom'

export default function ProductDetails({addToCart}) {
  const {id} = useParams();
  const [product, setProduct] = useState(null)
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
    .then(res => res.json())
    .then(data => {setProduct(data)});
  },[id]);

  if(!product)
    return <p className='p-4'>Loading</p>

  return (
    <div className='p-6'>
      <img src={product.image} className='h-60 mx-auto object-contain'/>
      <h2 className="text-lg font-bold mt-4">{product.title}</h2>
      <p className='mt-2'>{product.description}</p>
      <p className="font-bold mt-2">{Math.round(product.price*80)}</p>
      <div className='flex gap-6'>
      <button style={{
        background:"green",
        color:"white",
        padding:"10px 20px",
        border:"none",
        marginTop:"10px",
        cursor:"pointer",
      }} onClick={()=> alert("Ordered placed successfully!")}>
        Buy Now
      </button>

      {/* <button
      onClick={() => addToCart(product)} className='bg-blue-500 text-white px-4 py-2 mt-4'>
        Add to Cart
      </button> */}
      </div>
    </div>
  )
}
