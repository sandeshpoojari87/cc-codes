
import { useState } from 'react'
import './App.css'
import About from './Component/About'
import Conditional from './Component/Conditional'
import Contact from './Component/Contact'
import Event from './Component/Event'
import Home from './Component/Home'
import UseState from './Component/Hook/UseState'
import List from './Component/List'
import Product from './Component/Product'
import Props from './Component/Props'
import Froms from './Component/Froms'
import Form1 from './Component/Form1'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Navbar from './Component/Navbar'
import UseState1 from './Component/Hook/UseState1'
import UseEffect from './Component/Hook/UseEffect'

import Data1 from './Component/Hook/Data1'
import Data2 from './Component/Hook/Data2'
import Data3 from './Component/Hook/Data3'
import Usestate2 from './Component/Usestate2'
import UseRef from './Component/Hook/UseRef'
import UseContext from './Component/Hook/UseContext'
import UseMemo from './Component/Hook/UseMemo'
import UseCall from './Component/Hook/UseCall'
import UseFetch from './Component/Hook/UseFetch'
import Custom from './Component/Hook/Custom'
import Custom1 from './Component/Hook/Custom1'
import Create from './Component/Crud/Create'
import Read from './Component/Crud/Read'
function App() {
  // const[data,setdata]=useState(10)
  // let stu={
  //   name:"sandesh",
  //   rollno:67,
  //   city:"pune",
  //   lang:"Marathi"
  // }
  // let emp={
  //   ename:"ganesh",
  //   Esal:780000,
  //   Ecompany:"TCS"
  // }
  return (
    <>
    {/* <Home/> */}
    {/* <Event/> */}
    {/* <Contact/> */}
    {/* <Product/> */}
    {/* <About/> */}
    {/* <Props name="riya" email="Riya@gamil.com" city="Pune" lang="HTML"/> */}
    {/* <Props name="siya" email="siya@gamil.com" city="mumbai"/> */}
    {/* <Props data1={data}/>
    <button onClick={()=>setdata(data+1)}>click</button> */}
    {/* <Props stu1={stu} emp1={emp}/> */}
    {/* <Conditional/> */}
    {/* <Props name="riya" email="Riya@gamil.com"/>
    <Props name="siya" email="siya@gamil.com"/> */}
    {/* <List/> */}
    {/* <UseState/> */}
    {/* <Froms/> */}
    {/* <Form1/> */}
   
    {/* <BrowserRouter> */}
     {/* <ul>
      <li><Link to='/' className='xy'>Home</Link></li>
      <li><Link to='/about' className='xy'>About</Link></li>
      <li><Link to='/contact' className='xy'>Contact</Link></li>
      <li><Link to='/product' className='xy'>Product</Link></li>
    </ul> */}
    {/* <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/product' element={<Product/>}/>
      <Route path='/form' element={<Form1/>}/>
    </Routes>
     */}
    {/* </BrowserRouter> */}
    {/* <UseState1/> */}
    {/* <UseEffect/> */}
    {/* <Data1/> */}
    {/* <Data2/> */}
    {/* <Data3/> */}
    {/* <Usestate2 name='sandesh' language="english" rollno="12"/> */}
    {/* <UseRef/> */}
    {/* <UseContext/> */}
    {/* <UseMemo/> */}
    {/* <UseCall/> */}
    {/* <UseFetch/> */}
    {/* <Custom/> */}
    {/* <Custom1/> */}
    {/* <BrowserRouter>
    <Routes>
      <Route path='/' element={<Create/>}/>
      <Route path='/read' element={<Read/>}/>
    </Routes>
    </BrowserRouter> */}

    <BrowserRouter>
    <Route path='/' element={Create}/>
    <Route path='/read' element={<Read/>}></Route>
    
    </BrowserRouter>
    </>
  )
}

export default App
