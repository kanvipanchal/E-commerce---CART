import axios from 'axios';
import React, { useEffect, useState,createContext } from 'react'

export const ProdContext = createContext();

const ProductContext = ({ children }) => {

    const [products, setProducts] = useState([]);


    useEffect(() => {
        const fetchProducts = async () => {
            const res = await axios.get('https://dummyjson.com/products')
            setProducts(res.data.products) 
        }
        fetchProducts();

    }, [])


    return (
        <div>
            <ProdContext.Provider value={ {products} }>
                {children}
            </ProdContext.Provider>
        </div>
    )
}

export default ProductContext