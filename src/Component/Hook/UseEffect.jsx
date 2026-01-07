import React, { useEffect, useState } from 'react'

const UseEffect = () => {
    const[count,setcount]=useState(0)
    const[value,setvalue]=useState(50)
    const[data,setdata]=useState(0)
    useEffect(()=>{
        let a=10;let b=5
        console.log("UseEffect Call...!")
        console.log(a+b)

    },[count])
    useEffect(()=>{
        setTimeout(()=>{
            setdata(data+1)
        },2000)
    })
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>setcount(count+1)}>Click</button>
      <h2>{value}</h2>
      <button onClick={()=>setvalue(value-1)}>Click</button>
      <h1>{data}</h1>
    </div>
  )
}

export default UseEffect
