import React, { useEffect } from 'react'
import { useState, createContext } from 'react'
// import { Children } from 'react'

export const ProductContext = createContext(({}));

export const ProductProvider = ({children}) =>{
    const API = "https://nestjs-api-3.onrender.com/api/products";

    const [product, setproduct] = useState([]);

    const getProduct = async() => {
        // use for fetch aip from json data
        const res = await fetch(API);

        //push apidata to data from json()
        const data = await res.json();

        console.log(data);

        setproduct(data);
    }

    useEffect(() => {getProduct();}, [])
    return (
        <ProductContext.Provider 
        value={{
            product,
            setproduct,
            getProduct
        }}>
            {children}
        </ProductContext.Provider>
    )
}



export default ProductContext
