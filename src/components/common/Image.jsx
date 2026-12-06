import React from 'react'
import { getImage } from '../../hooks/useImage'


const Image = ({src, name, alt, className}) => {
  const finalSrc = src || getImage(name)

  if (!finalSrc) {
    return <div className={`bg-ph ${className || ''}`} role="img" aria-label={alt}></div>
  }
  return (
    <img src={finalSrc} alt={alt} className={className}/>
  )
}

export default Image
