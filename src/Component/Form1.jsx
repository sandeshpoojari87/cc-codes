import React, { useState } from 'react'

const Form1 = () => {
    const[data,setdata]=useState({name:"",email:"",city:"",lang:""})
    function handlesubmit(e){
        e.preventDefault()
        console.log(data)
        setdata({name:"",email:"",city:"",lang:""})
    }
    function handleChange(e){
       setdata({
        ...data,
            [e.target.name]:e.target.value
    })
    }
  return (
    <div>
      <form>
    Name:<input type='text' name='name' 
    onChange={handleChange}
    value={data.name}
    /><br/><br/>
    Email:<input type='email' name='email'
    onChange={handleChange}
    value={data.email}
    /><br/><br/>
    City:<input type='text' name='city'
    onChange={handleChange}
    value={data.city}
    /><br/><br/>
    Lang:<input type='text' name='lang'
    onChange={handleChange}
    value={data.lang}
    /><br/><br/>
    <button onClick={handlesubmit}>CLick</button>
      </form>
    </div>
  )
}

export default Form1
