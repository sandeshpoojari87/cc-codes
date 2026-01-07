import React, { useRef } from 'react'

const UseRef = () => {
    let valref=useRef()
    let tryref=useRef()
    let dataref=useRef()
    let colorref=useRef()
    let formref=useRef()
    function myfun(){
        valref.current.value=1000;
        valref.current.focus()
        valref.current.style.color='red'
        valref.current.style.backgroundColor="yellow"
        valref.current.style.fontSize="40px"
    }
    function myfun1(){
            tryref.current.value='Sandesh'
            tryref.current.focus();
            tryref.current.style.cssText=`
            color:blue;
            font-size:40px;
            background-color:aqua;
            border:3px solid red;
            `
    }
    function myfun2(){
        dataref.current.innerHTML="Hello Changed"
        dataref.current.style.cssText=`
        color:red;
        text-align:center;
        background-color:yellow;
        border:2px solid black;
        text-decoration:underline;
        `

    }
    function myfun3(){
colorref.current.innerHTML="Hellow java"
colorref.current.style.cssText=`
 font-size:40px;
 color:red;
 background-color:black;
 text-align:center;
`
    }
    function myfun4(){
        formref.current.style.cssText=`
        border:3px solid red;
        `
    }
  return (
    <div>
      <input type="text" ref={valref}/>
      <button onClick={myfun}>Click</button><br/><br/>
      <input type="text" ref={tryref} />
      <button onClick={myfun1}>Click</button>
      <h1 ref={dataref}>Hello React</h1>
      <button onClick={myfun2}>Click</button>
      <h1 ref={colorref}>Hellow world</h1>
      <button onClick={myfun3}>Submit</button><br/><br/>
      <input type="text" onClick={myfun4}  ref={formref}/>
    </div>
  )
}

export default UseRef
