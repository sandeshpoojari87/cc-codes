import React from 'react'
import UseFetch from './UseFetch'

const Custom = () => {
    const[data]=UseFetch('https://jsonplaceholder.typicode.com/users')
  return (
    <div>
      {
        data.map((item)=>{
            return(
                <>
                <h1>{item.name}</h1>
                </>
            )
        })
      }
    </div>
  )
}

export default Custom
