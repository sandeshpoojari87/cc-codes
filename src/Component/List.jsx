import React from 'react'

const List = () => {
const s1=[{name:"riya",rollno:67,lang:"HTML",city:"Pune"}]
const s2=[{name:"ganesh",Education:"MSC", other:{city:"Mumbai",nager:"sasane"}}]
let s3=[{name:"Roshan",data:{education:"MSC",other:{city:"Nashik",state:"maha"}}}]
    // let s2=[788,43,3,2,4]
    // let s3=s2.map(myfun)
    // function myfun(value){
    //     return value+10
    // }
    // console.log(s3)
  return (
    <div>
      {/* <h1>{s1.name}</h1> */}
      {/* {
        s1.map((item)=>{
            return(
                <>
                <h1>{item.name}</h1>
                <h2>{item.rollno}</h2>
                <h3>{item.city}</h3>
                <h4>{item.lang}</h4>
                </>
            )
        })
      } */}
      {/* {
        s2.map((item)=>{
            return(
                <>
                <h1>{item.name}</h1>
                <h2>{item.other.city}</h2>
                <h2>{item.other.nager}</h2>
                </>
            )
        })
      } */}
      {
        s3.map((item)=>{
            return(
                <>
                <h1>{item.name}</h1>
                <h2>{item.data.other.city}</h2>
                <h1>{item.data.education}</h1>
                </>
            )
        })
      }
    </div>
  )
}

export default List
