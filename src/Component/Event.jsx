import React from 'react'

const Event = () => {
    function myfun(){
        document.getElementById('ab').innerHTML="Welcome js..!"
        document.getElementById('ab').style.cssText=`
        color:red;
        text-align:center;
        background-color:yellow;
        `
    }
    let a=10;let b=20;
    let c=a+b;
  return (
    <div>
<h1 id='ab'>Hello js</h1>
<button onClick={myfun}>Click</button>
<h1>{c}</h1>
    </div>
  )
}

export default Event
