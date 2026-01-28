import React, { useState } from 'react'

const Counter = () => {
    const[count,setCount]= useState(0)
    
  return (

    <div>
        <p>Count :{count}</p>
        {count===0 ? (<p>Start Counting</p>)
        :(<p>Counting</p>)
        }
        <button onClick={()=>setCount(prev => prev+1)}>+</button>
        <button onClick={()=>setCount(prev=>prev-1)}disabled ={count===0}>-</button>
        <button onClick={()=>setCount(0)}>reset</button>
    </div>
  )
}

export default Counter