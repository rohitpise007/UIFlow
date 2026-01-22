import React from 'react'
import Navbar from './Navbar'
import Page1Containt from './Page1Containt'

const Section1 = (props) => {
  console.log(props.users)

  return (
    <div className="h-screen w-full " >
      <Navbar></Navbar>
      <Page1Containt users={props.users}></Page1Containt>
    </div>
  )
}

export default Section1
