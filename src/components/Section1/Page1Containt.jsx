import React from 'react'
import LeftContaint from './LeftContaint'
import RightContaint from './RightContaint'

const Page1Containt = (props) => {
  return (
    <div className='py-10 gap-10 flex  item-center h-[90vh]  px-18'>
      
      <LeftContaint></LeftContaint>
      <RightContaint users={props.users}></RightContaint>
    </div>
  )
}

export default Page1Containt
