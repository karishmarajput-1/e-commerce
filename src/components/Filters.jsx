import React from 'react'

export default function Filters({search, setSearch, category, setCategory, categories}) {
  return (
    <div className='p-4 flex gap-4 flex-col md:flex-row'>
      <input 
      type="text"
      placeholder='Search'
      className='border p-2 rounded'
      value={search}
      onChange={(e) => setSearch(e.target.value)}      
      />
      <select
      className='border p-2 rounded'
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All</option>
        {categories.map((cat, i) => (
          <option key={i} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  )
}
