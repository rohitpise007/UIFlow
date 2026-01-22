import React from 'react'
import RightCard from './RightCard'

const RightContaint = (props) => {
  console.log(props.users);
  return (
    <div id="right" className='h-175 flex overflow-auto felx-nowrap gap-3 p-6 w-3/4  '>
      
      {props.users.map(function(elem, idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}></RightCard>
      })}
      
      
    </div>
  )
}

export default RightContaint
