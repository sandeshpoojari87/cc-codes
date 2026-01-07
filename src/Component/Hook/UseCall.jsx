import React, { useCallback, useState } from 'react'
import ChildD from './ChildD'

const UseCall = () => {
    const[count,setcount]=useState(0)
    const[value,setvalue]=useState(50)
    function myfun(){
        // console.log("Count call...!")
        setcount(count+1)
    }
   
    let learning=useCallback(()=>{

    },[value])
    // let learning=useCallback(()=>{
    //     //
    // },[count])
  return (
    <div>
        <ChildD learning={learning}/>
      <h1>{count}</h1>
      <button onClick={myfun}>Click</button>
      <h2>{value}</h2>
      <button onClick={()=>setvalue(value-1)}>Click</button>
    </div>
  )
}

export default UseCall
