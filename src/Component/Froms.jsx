import React, { useState } from 'react'

const Froms = () => {
    const[name,setname]=useState('')
    const[email,setemail]=useState('')
    function handlesubmit(e){
        e.preventDefault()
        console.log(name,email)
        setname("")
        setemail("")
    }
  return (
    <div>
      <form>
        Name:<input type='text' name='name'
        onChange={(e)=>setname(e.target.value)}
        value={name}
        /><br/><br/>
        Email:<input type='email' name='email'
        onChange={(e)=>setemail(e.target.value)}
        value={email}
        /><br/><br/>
        <button onClick={handlesubmit}>Click</button>
      </form>
    </div>
  )
}

export default Froms
