import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Data = () => {
    const[data,setdata]=useState([])
    async function getdata(){
        let res=await axios.get('https://jsonplaceholder.typicode.com/users')
        setdata(res.data)
        console.log(res)
    }
    // getdata()
    function getdata(){
      axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res)=>{
        setdata(res.data)
      })
    }
    useEffect(()=>{
      getdata()
    },[])
  return (
    <div>
      {
        data.map((item)=>{
            return(
                <>
                <h1>{item.name}</h1>
                <h2>{item.email}</h2>
                <h2>{item.address.city}</h2>
                </>
            )
        })
      }
    </div>
  )
}

export default Data
