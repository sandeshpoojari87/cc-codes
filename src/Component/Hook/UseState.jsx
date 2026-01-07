import React, { useState } from 'react'

const UseState = () => {
const [count,setcount]=useState(10)
const [value,setvalue]=useState(50)
const[data,setdata]=useState("riya")
const[student,setstudent]=useState({name:"roshan",rollno:89,city:"Pune"})
function myfun(){
    console.log("useStatecall..")
    setcount(count+1)
}
function myfun1(){
    setvalue(value-1)
}
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={myfun}>click</button>
        <h2>{value}</h2>
        <button onClick={myfun1}>Click</button>
        <h1>{data}</h1>
        <button onClick={()=>setdata("siya..")}>Click</button>
        <h1>{student.name}</h1>
    </div>
  )
}

export default UseState
