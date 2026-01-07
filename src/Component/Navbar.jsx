import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
       <ul>
      <li><Link to='/' className='xy'>Home</Link></li>
      <li><Link to='/about' className='xy'>About</Link></li>
      <li><Link to='/contact' className='xy'>Contact</Link></li>
      <li><Link to='/product' className='xy'>Product</Link></li>
    </ul>
    </div>
  )
}

export default Navbar
