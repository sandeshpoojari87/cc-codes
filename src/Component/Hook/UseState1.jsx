import React, { Component, useState } from 'react'

const UseState1 = () => {
    const[count,setcount]=useState(0)
    const[value,setvalue]=useState(50)
    function myfun(){
        setcount(count+1)
        console.log("UseState call....!")
    }
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={myfun}>Click</button>
      <h1>{value}</h1>
      <button onClick={()=>setvalue(value-1)}>Click</button>
    </div>
  )
}

export default UseState1
