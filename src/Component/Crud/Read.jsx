import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Read = () => {
    const[data,setdata]=useState([])

    let histoy1=useNavigate()
    function getdata(){
        axios.get('https://691555ce84e8bd126af989fc.mockapi.io/Crud1')
        .then((res)=>{
            setdata(res.data)
        })
    }
    useEffect(()=>{
        getdata()
    },[])
function handleEdit(item){
        histoy1('/',{state:{item}})
}

    function handleDelete(id){
            axios.delete(`https://691555ce84e8bd126af989fc.mockapi.io/Crud1/${id}`)
            .then((res)=>{
                alert("data Deleted")
                console.log(res.data)
            })
    }
  return (
    <div>
      <h1>Read Operation</h1>
  
         <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th></th>
                <th></th>
            </tr>
        </thead>
        {
            data.map((item)=>{
                return(
                    <tbody>
                        <tr>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td><button onClick={()=>handleEdit(item)}>Edit</button></td>
                        <td> <button onClick={()=>handleDelete(item.id)}>Delete</button></td>
                        </tr>
                    </tbody>
                )
            })
        }
     </table>
    
    </div>
  )
}

export default Read
