import axios from 'axios'
import React, { useEffect, useState } from 'react'

const UseFetch = (url) => {
    const[data,setdata]=useState([])

    // useEffect(()=>{
    //     fetch(url)
    //     .then(res=>res.json())
    //     .then((data)=>{
    //         setdata(data)
    //     })
    // },[])
     async function getdata(){
        let res=await axios.get(url)
        setdata(res.data)
    }
    useEffect(()=>{
        getdata()
    },[])
    return[data]
//   return (
//     <div>
//       {
//         data.map((item)=>{
//             return(
//                 <>
//                 <h1>{item.name}</h1>
//                 </>
//             )
//         })
//       }
//     </div>
//   )
}

export default UseFetch
