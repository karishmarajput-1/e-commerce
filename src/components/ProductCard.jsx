import React from 'react'
import { Link, Navigate } from 'react-router-dom'

export default function ProductCard({product, addToCart}) {
  return (
    <div className='border p-4 rounded shadow product-card onClick={()=> Navigate(`/product/${item.id}`)}'>
      <Link to={`/product/${product.id}`}>
      <img src={product.image} alt={product.tittle} className='h-40 mx-auto object-contain' />
      <h2 className='text-sm mt-2'>{product.tittle}</h2>
      </Link>

      <p className='font-bold'>{Math.round(product.price*80)}</p>
      <button 
      onClick={() => addToCart(product)}
      className='bg-blue-500 text-white px-3 py-1 mt-2 rounded'>
        Add to Cart
      </button>
    </div>
  )
}
