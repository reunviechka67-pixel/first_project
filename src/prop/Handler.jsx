import React from 'react'
import { useState } from 'react';

function Handler() {
   const [name, setname] = useState();
   const handlechang = (e)=>
  {
    setname(e.target.value)
  }
  return (
    <div>
      <label htmlFor="">Enter your name </label><br />
      <input type="text" value={name} onChange={handlechang} className='form-control w-25'  />

      <h1>Hello, {name}</h1>
    </div>
  )
}

export default Handler
