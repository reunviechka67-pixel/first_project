import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'


function Effice() {
    const [count, setCount] = useState(0);

    useEffect(()=>{
        console.log(`Count is redender data to : ${count}`);
    })
  return (
    <div>
      <h1>
        Count : {count}
      </h1>
       <button onClick={() => setCount(count+1)}>Add Number</button>
    </div>
  )
}

export default Effice
