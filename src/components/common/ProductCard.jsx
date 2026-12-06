import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiShoppingCart, FiHeart, FiShare2 } from 'react-icons/fi'
import Image from './Image'
import Rating from './Rating'

const iconBtn = "w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center border border-brand transition-all duration-300"

const ProductCard = ({item}) => {
  return (
    <div className='group border border-transparent hover:border-line rounded-[10px] p-3 md:p-5 h-full transition-all duration-300 bg-white'>
      <div className='relative'>
        <NavLink to={`/product/${item.id}`}>
          <Image name={item.image} alt={item.title} className='w-full aspect-square object-cover'/>
        </NavLink>
        {item.discount && (
          <span className='absolute top-0 right-0 bg-brand text-white text-xs md:text-sm font-bold px-3 py-1 rounded-[5px]'>{item.discount}%</span>
        )}
        <div className='absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300'>
          <button className={`${iconBtn} bg-brand text-white`}><FiShoppingCart /></button>
          <button className={`${iconBtn} bg-white text-brand hover:bg-brand hover:text-white`}><FiHeart /></button>
          <button className={`${iconBtn} bg-white text-brand hover:bg-brand hover:text-white`}><FiShare2 /></button>
        </div>
      </div>
      <p className='mt-5 text-xs tracking-[0.2em] uppercase'>{item.category}</p>
      <NavLink to={`/product/${item.id}`} className='block mt-3 font-poppins font-semibold text-sm md:text-base leading-6 line-clamp-2 group-hover:text-brand group-hover:underline'>
        {item.title}
      </NavLink>
      <Rating rating={item.rating} count={item.reviews} className='mt-2'/>
      <div className='mt-4 flex items-center gap-2 flex-wrap'>
        <span className={`font-poppins font-semibold text-lg md:text-xl ${item.oldPrice ? 'text-brand' : ''}`}>${item.price}</span>
        {item.oldPrice && <span className='text-xs line-through opacity-60'>${item.oldPrice}</span>}
      </div>
    </div>
  )
}

export default ProductCard
