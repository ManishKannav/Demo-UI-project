import React from 'react'

const RightCardContent = (props) => {
  return (
       <div className='h-full w-full top-0 left-0 absolute p-8 flex flex-col justify-between'>
            <h2 className='h-12 w-12 bg-white rounded-full flex justify-center items-center text-2xl font-semibold'>{props.id + 1}</h2>
            <div>
                <p className='text-xl leading-relaxed text-white '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet est officia tempore quia. Itaque, corporis?</p>
            </div>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>
  )
}

export default RightCardContent