import React, { useEffect, useMemo, useState } from 'react'

const UseMemo = () => {
    const[count,setcount]=useState(0)
    const[value,setvalue]=useState(50)
    const[data,setdata]=useState(5)
    
    let multi=useMemo(()=>{
        console.log("count Call...")
        return count+5
    },[count])
    
    // let val=useMemo(()=>{
    //     console.log("Value Call...")
    //     return value-5
    // },[value])

    // let dataval=useMemo(()=>{
    //     return data*5
    // },[data])
  return (
    <div>
      <h1>Use Memo hook</h1>
      <h1>{count}</h1>
      <h2>{multi}</h2>
      {/* <button onClick={()=>setcount(count+1)}>Click</button> */}
      {/* <h1>{value}</h1>
      <h2>{val}</h2>
      <button onClick={()=>setvalue(value+5)}>Click</button>
      <h1>{data}</h1>
      <h2>{dataval}</h2>
      <button onClick={()=>setdata(data+10)}>Click</button> */}
    </div>
  )
}

export default UseMemo
