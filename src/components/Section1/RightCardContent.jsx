import React from 'react'

import { ArrowRight } from 'lucide-react';
const RightCardContent = (props) => {
  return (
    <div>
      <div className='absolute top-0 left-0 h-full w-full rounded-4xl p-10 flex flex-col justify-between '>
            <h2 className='bg-white text-2xl font-bold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
        <div className='gap-8'>    
        <p className='text-lg text-white leading-relax text-white mb-10 '> Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, accusamus. Delectus, ea! Modi necessitatibus beatae sint iusto, alias laboriosam et aut quo iste itaque esse.

        </p>
            <div className='flex justify-between '>
                <button className='bg-blue-600 text-white font-semibold px-8 py-4 rounded-full text-sm '>{props.tag}</button>
                <button className='bg-blue-600 text-white font-semibold px-8 py-4 rounded-full text-sm '><ArrowRight /> </button>
            </div>
        </div>
        </div>
    </div>
  )
}

export default RightCardContent
