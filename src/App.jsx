import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import ProductDetails from './pages/ProductDetails';
// import Home from './pages/Home';

export default function App() {
  const [product, setProduct] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  })

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [])

  const categories = [...new Set(product.map(p => p.category))]
  const filteredProducts = product.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === "all" || p.category === category)
  )
  const addToCart = (product) => {
    setCart(prev => {
      const exit = prev.find(item => item.id === product.id);
      if (exit) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }
  const removeFromCart = (id) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item).filter(item => item.quantity > 0))
  }
  return (
    <div>
      <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}/>
        <Routes>
          <Route path='/' element={
          <>
          <Filters
          search={search} 
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          categories={categories}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
            {filteredProducts.map(product => (
              <ProductCard key={product.id}
              product={product}
              addToCart={addToCart}/>
            ))}
          </div>
          <Cart
          cart={cart}
          addToCart={addToCart}
          removeFromCart={removeFromCart}/>
          </>
        }/>
        {/* <Route path='/' element={<Home/>}/> */}
        <Route path='/product/:id' element={<ProductDetails/>}
          addToCart={addToCart}
        />
        </Routes>
    </div>
  )
}
