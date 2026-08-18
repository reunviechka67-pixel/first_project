// import React from 'react'
// import Footer from './component/Footer'
// import Navbar from './component/Navbar'
// import Featur from './component/Featur'

// function App() {
//   return (
//     <div>
//       <Navbar/>
//       <Footer/>
//       <Featur/>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import { useState } from 'react'

// function App() {

//   const [count, setcount] = useState(0);

//   return (
//     <div>
//       <h1 className='text-5xl font-bold text-center'>Count, {count}</h1>
//       <div className='text-center'>
//           <button className='btn bg-danger text-light' onClick={()=>setcount(count + 1)}>Click +</button>
//           <button className='btn bg-primary text-light' onClick={()=>setcount(count - 1)}>Click -</button>
//       </div>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// function App() {
//   const [text, settext] = useState(true);
//   return (
//     <div className='text-center'>
//       <button className='btn bg-primary text-white' onClick={()=>settext(!text)}>
//         {text? "hide":"show" }
//       </button>

//       {text && (<h1 className='text-center'>Text Show</h1>)}
//     </div>
//   )
// }

// export default App


// import React, { useState } from "react";

// function App() {

//   const [isVisible, SetIsVisible] = useState(true);

//   return (
//     <div>

//         <h1>{isVisible ? "Hello, React!" : "Goodby, React!"}</h1>
//         <button onClick={() => SetIsVisible(!isVisible)}>Toggle Tex</button>
      
//     </div>
//   )
// }



// export default App


// import Employee from './prop/Employee'

//   const employee = {
//                     id:1,
//                     name:"koko",
//                     gender:'F',
//                     position:"IT",
//                     salary:"2222"
//                  }

// function App() {
//   return (
//     <div>
//       <Employee id={employee.id} name={employee.name} gender={employee.gender} position={employee.position} salary={employee.salary} />
//     </div>
//   )
// }

// export default App


// import Employye from "./prop/Employye";

// function App() {
//   const employee =[
//                       {
//                         id:1,
//                         name:"VIECHKA",
//                         gender:"Famele",
//                         position:"IT",
//                         salary:"2000",
//                       },
//                       {
//                         id:2,
//                         name:"HENG",
//                         gender:"Famele",
//                         position:"Teacher",
//                         salary:"2000",
//                       },
//                       {
//                         id:3,
//                         name:"PICH",
//                         gender:"Famele",
//                         position:"Midewife",
//                         salary:"2000",
//                       },
//                       {
//                         id:4,
//                         name:"PUPU",
//                         gender:"Mele",
//                         position:"Doctor",
//                         salary:"2000",
//                       },
//                   ]
//   return (
//     <div>
//       <Employye employee={employee}/>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import Handler from './prop/Handler'
// import { useState } from 'react'

// function App() {
  
//   return (
//     <div>
//       <Handler/>
//     </div>
//   )
// }

// export default App

// import React from "react";
// import ProductCard from "./prop/ProductCard";
// import product from "./data/product";
// import Navbar from "./component/Navbar";
// import Hero from "./component/Hero";

// function App() {
//   return (
//     <>
//      <Navbar/>
//      <Hero/>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
//         {product.map((product) => (
//           <ProductCard
//             key={product.id}
//             product={product}
//           />
//         ))}
//       </div>
//     </>
//   );
// }

// export default App;

// import React from 'react'
// import Effice from './hook/Effice'
// function App() {
//   return (
//     <div>
//       <Effice/>
//     </div>
//   )
// }

// export default App

// import React, {useContext} from 'react'
// import ProductCard from './page/ProductCard'
// import ProductContext from './hook/ProductContext'
// function App() {
//   const { product } = useContext(ProductContext);
//   return (
//     <div>
//       <div className='grid md:grid-cols-3 lg:grid-cols-4 gap-3 p-3'>
//         {product?.map((item) => (
//           <ProductCard key={item._id} product={item}/>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default App



import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Mainlayout from './component/layout/Mainlayout'
import Homepage from './page/homepage'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>

        <Route path='/home' element={<Mainlayout/>}/>

        <Route path='/' element={<Homepage/>}/>

      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App




