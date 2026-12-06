import React from 'react'
import { FiPlus, FiMinus } from 'react-icons/fi'
import Image from '../../common/Image'

const ContactMap = () => {
  return (
    <div className='relative rounded-[15px] overflow-hidden bg-ph h-[320px] md:h-[600px]'>
      <Image name='map' alt='map' className='absolute inset-0 w-full h-full object-cover'/>

      <div className='absolute top-4 left-4 md:top-6 md:left-6 bg-white rounded-[10px] shadow-lg p-4 md:p-6 flex gap-4 max-w-[330px]'>
        <div>
          <h4 className='font-poppins font-semibold text-sm md:text-base'>E-Shop Headquarter</h4>
          <p className='text-xs mt-3 leading-5'>123 Main Street, Anytown<br/>New York, USA</p>
          <p className='text-brand text-[10px] mt-3'>View on Google Maps</p>
        </div>
        <div className='w-20 h-20 md:w-28 md:h-24 bg-ph shrink-0'></div>
      </div>

      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center'>
        <span className='w-6 h-6 rounded-full bg-brand/40 flex items-center justify-center'><span className='w-3 h-3 rounded-full bg-brand'></span></span>
      </div>

      <div className='absolute right-4 bottom-4 md:right-6 md:bottom-12 bg-white rounded-[10px] shadow-lg overflow-hidden flex flex-col'>
        <button className='w-12 h-12 flex items-center justify-center border-b border-line cursor-pointer'><FiPlus/></button>
        <button className='w-12 h-12 flex items-center justify-center cursor-pointer'><FiMinus/></button>
      </div>
    </div>
  )
}

export default ContactMap
