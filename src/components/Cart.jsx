import React from 'react'

export default function Cart({cart, addToCart, removeFromCart}) {
  return (
    <div className='p-4 bg-gray-200'>
      <h2 className="text-xl font-bold mb-2 text-white bg-black">Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map((item) => (
        <div key={item.id}
        className='flex justify-between border-b py-2'>
          <p
          className='text-sm'>{item.title}<span className='text-lg text-blue-600'>(x{item.quantity})</span></p>
          <div className="flex gap-2">

            <button className="bg-green-500 text-white px-2"
            onClick={() => addToCart(item)}>+</button>
            <button className="bg-red-500 text-white px-2"
            onClick={() => removeFromCart(item.id)}>-</button>
          </div>
        </div>
      ))}
    </div>
  )
}
