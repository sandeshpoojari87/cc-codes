import React from 'react'
import Contact from './Contact';
import About from './About';

const Conditional = () => {
    let a=5;let b=7;
    // if(a=='5'){
    //     console.log("True")
    // }
    // else{
    //     console.log("false")
    // }
  return (
    <div>
      {/* {
        a==='5'?<h1>Condition True</h1>:<h2>Condition false</h2>
      } */}
      {/* {
        a==='5'?<h1>Condition 1</h1>:
        b=='7'?<h1>Condition 2</h1>:
        <h2>Default Condition</h2>
      } */}
      {/* {
        (a=='5'||b==='7')?<h1>Condition 1</h1>:
        (b=='7'&& a=='5')?<h2>Condition 2</h2>:
        <h2>Default condition</h2>
      } */}
      {
        a==='5'?<Contact/>:<About/>
      }
    </div>
  )
}

export default Conditional
