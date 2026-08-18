// import React from 'react';
// import { FaStar } from 'react-icons/fa';
// import { FaCarTunnel } from 'react-icons/fa6';
// import { FaShoppingCart } from 'react-icons/fa';
// import product from '../data/product';

// function ProductCard({product}) {
//   return (
//     <div>
//       <div>
//           <img 
//           src="{product?.image[1]}" 
//           alt="{product.name}"
//           className='w-full h-86 object-cover'
//           />

//           <div className='p-4'>
//               <span>{product.category?.name}.{product.brand?.name}</span>
//               <p>{product.name}</p>
//               <p><span><FaStar><FaStar><FaStar></FaStar></FaStar></FaStar></span></p>
//               <div>
//                 <p>{product.price}$ <del>{product.oringinalprice}</del></p>
//                 <button>Add <FaShoppingCart></FaShoppingCart></button>
//               </div>
//           </div>
//       </div>
//     </div>
//   )
// }

// export default ProductCard


import { FaStar, FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {
    return (
        <div className="border rounded shadow">

            <img
                src={product?.images?.[0]}
                alt={product?.name}
                className="w-full h-64 object-cover"
            />

            <div className="p-4">

                <span>
                    {product?.category?.name} | {product?.brand?.name}
                </span>

                <h2>{product?.name}</h2>

                <div className="flex text-yellow-500">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                </div>

                <div className="flex justify-between items-center mt-3">

                    <div className="gap-2">
                        <p>
                        ${product?.price} 
                        $<del>
                            {product?.originalprice}
                        </del>
                    </p>
                    </div>

                    <button className="bg-blue-500 text-white px-3 py-1 rounded flex items-center gap-2">
                        Add
                        <FaShoppingCart />
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;
