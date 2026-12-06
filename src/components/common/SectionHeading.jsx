import React from 'react'
import { NavLink } from 'react-router-dom'
import { HiOutlineArrowLongRight } from 'react-icons/hi2'

const SectionHeading = ({title, linkLabel = 'View All', url = '/shop', children}) => {
  return (
    <div className='flex items-center justify-between gap-4 mb-8'>
      <h2 className='font-poppins font-semibold text-2xl md:text-4xl'>{title}</h2>
      {children ? children : (
        <NavLink to={url} className='flex items-center gap-3 text-brand text-sm font-bold'>
          {linkLabel}
          <HiOutlineArrowLongRight className='text-2xl' />
        </NavLink>
      )}
    </div>
  )
}

export default SectionHeading
