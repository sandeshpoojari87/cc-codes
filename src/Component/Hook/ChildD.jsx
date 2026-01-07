import React from 'react'
import { memo } from 'react'
const ChildD = ({learning}) => {
    console.log("childD rendering...!")
  return (
    <div>
    </div>
  )
}

export default memo(ChildD)
