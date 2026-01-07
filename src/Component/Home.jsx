import React from 'react'
import './Home.css'
import About from './About'
import { FaCartArrowDown } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
const Home = () => {
  return (
     <div>
      <h1 className='Home-ab'>Welcome to home. page ..!</h1>
      {/* <h1>welcome</h1>
      <p>this is praa</p>
      <b>This is bold</b> */}
      {/* <About/> */}
      <FaCartArrowDown  style={{color:'red',fontSize:'30px'}}/>
      <IoMdContact />
     </div>
  )
}

export default Home
