import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  console.log(props.users);
  return (
    <div className='h-[90vh] py-5  px-15 flex items-center justify-between gap-10 overflow-hidden' >
        <LeftContent />
        <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content