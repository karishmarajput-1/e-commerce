import React from 'react'

export default function Navbar({cartCount}) {
  return (
    <div className='bg-black text-white p-4 flex justify-between'>
      <h1 className='text-xl font-bold'>E-Commerce</h1>
      <div>Cart: {cartCount}</div>
    </div>
  )
}
