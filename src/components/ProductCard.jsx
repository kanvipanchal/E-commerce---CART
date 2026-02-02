
import React, { } from 'react'

const ProductCard = ({product, cart, setCart}) => {

  const getdata = () => {
    setCart([...cart, product])
  }



  return (
   <>
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="relative h-64 overflow-hidden bg-gray-200">
      <img 
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <span className="absolute top-2 right-2 bg-white px-2 py-1 text-xs font-bold rounded shadow">
        {product.category}
      </span>
    </div>
    <div className="p-4">
      <h3 className="text-lg font-semibold text-gray-800">{product.title}</h3>
      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold text-gray-900">${product.price}</span>

        <button onClick={() => {getdata()} } className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          Add To Cart
        </button>

      </div>
    </div>
  </div>
   </>
  )
}

export default ProductCard