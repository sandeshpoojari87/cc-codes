import React, { useState } from 'react'



const Usestate2 = (props) => {
    let initalvalue=0
    const [data,setdata]=useState(initalvalue)
    function increase(){
        setdata(data+1)
    }
    function decrement(){
        setdata(data-1)
    }
    function reset(){
        setdata(initalvalue)
    }
    
  return (
    <div>
<h1>{data}</h1>
<button onClick={increase}>increment</button>
<button onClick={decrement}>Decrement</button>
<button onClick={reset}>Reset</button>
<h1>{props.name}</h1>
    </div>
  )
}

export default Usestate2
