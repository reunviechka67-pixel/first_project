import React, { useContext } from 'react'
import ProductCard from './ProductCard'
import { ProductContext } from '../hook/ProductContext'
import Navbar from '../component/Navbar'
// import { Brand } from '../data/Product'
import Hero from '../component/Hero'

function Homepage() {

  const {product} = useContext(ProductContext);
  return (
    <div className='p-0 m-0 '>
      <Navbar />
      <Hero/>
      <div className='m-auto max-w-350 mt-30'>

        <h1 className='font-extrabold text-4xl'>Populer Product</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-5 lg:grid-cols-4 gap-6'>
          {
            product?.map((p)=>(
              <div
              key={p._id}>
                <ProductCard product={p}/>
              </div>
            ))
          }
        </div>
      </div>

    </div>
  )
}

export default Homepage