import React, { useContext} from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import ProductCard from './components/ProductCard'
import  {ProdContext}  from './context/ProductContext'

const Products = ({ cart, setCart }) => {

   const  {products}  = useContext(ProdContext)
  

    return (
        <>
            <div className="min-h-screen flex flex-col bg-gray-50">

                <Header cart={cart} />

                <main className="flex-grow container mx-auto px-6 py-12">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-10">
                        <div>
                            <h1 className="text-4xl font-extrabold text-gray-900">Our Products</h1>
                            <p className="text-gray-600 mt-2">Discover our curated collection of essentials.</p>
                        </div>
                        <div className="mt-4 md:mt-0">
                            <span className="text-sm text-gray-400 font-medium">Showing {products.length} Items</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} cart={cart} setCart={setCart}/>
                        ))}
                    </div>

                </main>

                <Footer />
            </div>
        </>
    )
}

export default Products