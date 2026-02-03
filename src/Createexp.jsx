import React, { useState } from 'react'

const Createexp = () => {
    const[amount,setAmount]= useState("")
    const[category,setCategory]=useState("")
    const[description,setDescription]= useState("")


    const handleSubmit =(e)=>{
    e.preventDefault();

    const expensesData ={
        amount,
        category,
        description
    }
    console.log("Expenses",expensesData);

    setAmount("");
    setCategory("");
    setDescription("")
    
    }
  return (
    <div >
        <form onSubmit={handleSubmit}>
        <h3>Amount</h3>
     <input  placeholder='Amount'
     type='number' value={amount}
     onChange={(e)=> setAmount(e.target.value) }/><br/>
     <h3>Category</h3>
     <input placeholder='Category'
     type='text'
     value={category}
     onChange={(e)=>setCategory(e.target.value)}/><br/>
     <h3>Description</h3>
     <input placeholder='Description'
     type='text'
     value={description}
     onChange={(e)=>setDescription(e.target.value)}/>
     <button type='submit'>Submit</button>
     </form>
    </div>
  )
}

export default Createexp