import React from 'react'

const Input = ({type, name, placeholder, id, onChange, className, value}) => {
  return (
    <input type={type} name={name} placeholder={placeholder} id={id} onChange={onChange} value={value} className={className}/>
  )
}

export default Input
