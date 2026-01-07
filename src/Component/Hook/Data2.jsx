import React, { useEffect, useState } from 'react'

const Data2 = () => {
    const[data,setdata]=useState("")
    // function getdata(){
    //     fetch('https://jsonplaceholder.typicode.com/users')
    //     .then(res=>res.json())
    //     .then((data)=>{
    //             setdata(data)
    //     })
    // }
    async function  getdata() {
        let res=await fetch("https://dummyjson.com/products")
        let data=await res.json()
        setdata(data)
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
                {/* <h1>{item.name}</h1>
                <h1>{item.name.split('').slice(0,4)}</h1>
                <h2>{item.email.substring(0,4)}</h2> */}
                <h1>{item.id}</h1>
                </>
            )
        })
      }
    </div>
  )
}

export default Data2
