import React from 'react'
import RightCardContent from './RightCardContent'


const RightCard = (props) => {
  return (
    <div className='h-full overflow-hidden shrink-0  relative w-90  rounded-4xl'>
        <img className ='h-full w-full object-cover' src={props.img} alt='img' />
        <RightCardContent id={props.id}tag={props.tag}></RightCardContent>
    </div>
   
  )
}

export default RightCard
