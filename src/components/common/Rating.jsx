import React from 'react'
import { FaStar } from 'react-icons/fa'

const Rating = ({rating = 5, count, className}) => {
  return (
    <div className={`flex items-center gap-2 ${className || ''}`}>
      <div className='flex gap-0.5'>
        {[1,2,3,4,5].map((star) => (
          <FaStar key={star} className={`text-xs ${star <= rating ? 'text-star' : 'text-line'}`} />
        ))}
      </div>
      {count !== undefined && <span className='text-xs'>( {count} )</span>}
    </div>
  )
}

export default Rating
