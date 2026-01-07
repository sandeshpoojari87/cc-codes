import React, { createContext, useState } from 'react'
import ChildA from './ChildA'

let data=createContext()
let data1=createContext()
let data2=createContext()
const UseContext = () => {
const[name,setname]=useState("riya")
    let lname="Patil"
    let city="Pune"
  return (
    <div>
        <data.Provider value={{name,setname}}>
    <data1.Provider value={lname}>
          <data2.Provider value={city}>
                <ChildA/>
          </data2.Provider>
    </data1.Provider>
        </data.Provider>
    </div>
  )
}

export default UseContext
export{data,data1,data2}