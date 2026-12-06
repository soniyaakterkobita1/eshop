import React from 'react'

const Container = ({children, className}) => {
  return (
    <div className={`max-w-[1520px] mx-auto px-4 md:px-6 2xl:px-0 ${className || ''}`}>{children}</div>
  )
}

export default Container
