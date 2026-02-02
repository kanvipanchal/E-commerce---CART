import React, { useState } from 'react'

import Products from './Products'
import Cart from './Cart'
import { Route, Routes } from 'react-router-dom'

const App = () => {

    const [cart, setCart] = useState([]);
    
  return (
    <>
        <Routes>
            <Route path="/" element={<Products cart={cart} setCart={setCart} />} />
            <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        </Routes> 
    </>
  )
}

export default App