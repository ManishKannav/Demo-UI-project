import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = () => {
  return (
    <div className='h-[90vh] py-10  px-18 flex items-center justify-between gap-10 bg-amber-800' >
        <LeftContent />
        <RightContent />
    </div>
  )
}

export default Page1Content