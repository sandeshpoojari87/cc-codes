import React, { useContext } from 'react'
import { data ,data1, data2} from './UseContext'
const ChildC = () => {
    // let myname=useContext(data)
    let lname=useContext(data1)
    let city=useContext(data2)
const{name,setname}=useContext(data)

    function myfun(){
            setname("Siya")
    }
  return (
    <div>
      {/* <h1>my name is {props.name}</h1> */}
      {/* {
        <data.Consumer>
            {
                (name)=>{
                    return(
                        <>
                      {
                        <data1.Consumer>
                            {
                                (lname)=>{
                                    return(
                                        <>
                                        <h1>my name is {name}{lname}</h1>
                                        </>
                                    )
                                }
                            }
                        </data1.Consumer>
                      }
                        </>
                    )
                }
            }
        </data.Consumer>
      } */}
      <h2>{name}</h2>
      <button onClick={myfun}>CLick</button>
      <h1>my Name {lname} and {city}</h1>
    </div>
  )
}

export default ChildC
