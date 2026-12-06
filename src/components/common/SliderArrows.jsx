import React from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const arrowStyle = "absolute top-1/2 -translate-y-1/2 z-10 w-9 h-9 md:w-10 md:h-10 rounded-full border border-ink bg-white flex items-center justify-center cursor-pointer hover:bg-brand hover:border-brand hover:text-white transition-all duration-300"

export const PrevArrow = ({onClick}) => (
  <button onClick={onClick} className={`${arrowStyle} left-0 md:-left-5`}><FiChevronLeft /></button>
)

export const NextArrow = ({onClick}) => (
  <button onClick={onClick} className={`${arrowStyle} right-0 md:-right-5`}><FiChevronRight /></button>
)
