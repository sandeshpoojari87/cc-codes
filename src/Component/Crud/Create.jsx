import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {  useLocation, useNavigate } from 'react-router-dom'

const Create = () => {
    const[name,setname]=useState("")
    const[email,setemail]=useState("")
    

    let histroy=useNavigate()
    let location=useLocation()

    let item=location.state?.item
    useEffect(()=>{
      if(item){
        setname(item.name)
      setemail(item.email)
      }
    },[item])

function handlesubmit(e){
    e.preventDefault()
   if(item){
    axios.put(`https://691555ce84e8bd126af989fc.mockapi.io/Crud1/${item.id}`,{name,email})
    .then((res)=>{
      console.log(res.data)
      histroy('/read')
    })

   }
   else{
     axios.post("https://691555ce84e8bd126af989fc.mockapi.io/Crud1",{name,email})
    .then((res)=>{
            console.log(res)
            histroy('/read')
    })
    // console.log(name,email)
    setname("")
    setemail("")
   }
}
  return (
    <div>
      {/* <h1>Create data</h1> */}
      <form>
        Name:<input type='text' name="name"
        onChange={(e)=>setname(e.target.value)}
        value={name}
        /><br/><br/>
        Email:<input type='email' name='email'
        onChange={(e)=>setemail(e.target.value)}
        value={email}
        /><br/><br/>
        <button onClick={handlesubmit}>Submit</button>
      </form>
    </div>
  )
}

export default Create
