// import React from 'react'
// import styles from './About.module.css'
// const About = () => {
//   return (
//     <div>
//       {/* <h1 style={{color:'red',textAlign:'center'}}>Welcome to About page..!</h1> */}
//       <h1 className={styles.ab}>Welcome to About PAge...!</h1>
//     </div>
//   )
// }

// export default About


import React from 'react'
import { Link } from 'react-router-dom'
class About extends React.Component{
  render(){
    return(
      <>
      <h1>Welcome to  about page..!</h1>
     <Link to='/form'> <button>GotoForm</button></Link>
      </>
    )
  }
}
export default About