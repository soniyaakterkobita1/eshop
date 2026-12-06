import React from 'react'
import PrimaryButton from './PrimaryButton'

const ErrorIndex = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center gap-6 px-4'>
      <h1 className='font-poppins font-bold text-5xl md:text-7xl text-center'>404 Error</h1>
      <PrimaryButton label='Back To Home' url='/' className='!text-base !px-8 !py-3'/>
    </div>
  )
}

export default ErrorIndex
