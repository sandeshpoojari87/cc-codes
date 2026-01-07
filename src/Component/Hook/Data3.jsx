import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Data3 = () => {
    const [data,setdata]=useState([]);
    const[search,setsearch]=useState("");
   
    async function getdata() {
        let res = await axios.get('https://jsonplaceholder.typicode.com/users')
        setdata(res.data);
        console.log(res); 
    }
    useEffect(()=>{
           getdata();
    },[])
   
    //  let filtedata=data.filter((user)=>{
    //   return user.name.toLowerCase().includes(search.toLowerCase())
    // })
  return (
    <div>
    {/* <input type="text" 
    onChange={(e)=>setsearch(e.target.value)} 
     value={search}/>  
     {
      filtedata.map((item)=>{
        return(
          <>
          <h1>{item.name}</h1>
          </>
        )
      })
     }    */}
    </div>
  )
}

export default Data3
