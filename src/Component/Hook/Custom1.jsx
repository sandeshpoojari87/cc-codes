import React from 'react'
import UseFetch from './UseFetch'

const Custom1 = () => {
    const[data]=UseFetch('https://jsonplaceholder.typicode.com/todos')
  return (
    <div>
      {
        data.map((item)=>{
            return(
                <>
                <h1>{item.title}</h1>
                <h2>{item.id}</h2>
                </>
            )
        })
      }
    </div>
  )
}

export default Custom1
