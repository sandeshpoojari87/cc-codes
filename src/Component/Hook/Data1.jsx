import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Data1 = () => {
  const[data,setdata]=useState([])
  async function getdata(){
    let res= await axios.get("https://dummyjson.com/products")
    setdata(res.data)
    console.log(res)
  }

  useEffect(()=>{
    getdata()
  })
  // getdata()

  // function getdata(){
  //   axios.get("https://dummyjson.com/products")
  //   .then((res)=>{
  //     setdata(res.data)
  //     console.log("Data run",res)
  //   })
  //   .catch((err)=>{
  //     console.log("error",err)
  //   })
  //   .finally(()=>{
  //     console.log("run Sucessfully.!")
  //   })
  // }
 
  return (
    <>
    {
      data.map((item)=>{
        return(
          <>
          <h1>{item.products.title}</h1>
          </>
        )
      })
    }
    </>
  )
}

export default Data1
