import React from 'react'
import { NavLink } from 'react-router-dom'

const style = "block text-center bg-brand px-10 py-3.5 text-white font-bold text-base lg:text-xl w-fit cursor-pointer transition-all duration-300 border border-brand rounded-[10px] hover:bg-transparent hover:text-brand"

const PrimaryButton = ({label, onClick, className, type, url}) => {
  return (url ? (
    <NavLink to={url} className={`${style} ${className || ''}`}>{label}</NavLink>
  ) : (
    <button type={type} className={`${style} ${className || ''}`} onClick={onClick}>{label}</button>
  ))
}

export default PrimaryButton
