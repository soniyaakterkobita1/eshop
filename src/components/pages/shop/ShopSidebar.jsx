import React, { useState } from 'react'
import { FaAngleUp, FaAngleDown } from 'react-icons/fa'
import { CategoryData } from '../../../dummyData/NavData'

const brands = [
  { name: 'Apple', count: 565 }, { name: 'Samsung', count: 428 }, { name: 'ASUS', count: 323 },
  { name: 'Dell', count: 298 }, { name: 'Lenovo', count: 180 }, { name: 'HP', count: 98 }, { name: 'Panasonic', count: 17 },
]

const Box = ({title, children}) => {
  const [open, setOpen] = useState(true)
  return (
    <div className='py-6 border-b last:border-b-0 border-ink/20'>
      <div onClick={() => setOpen(!open)} className='flex items-center justify-between cursor-pointer mb-5'>
        <h4 className='font-poppins font-semibold text-lg'>{title}</h4>
        {open ? <FaAngleUp className='text-xs'/> : <FaAngleDown className='text-xs'/>}
      </div>
      {open && children}
    </div>
  )
}

const ShopSidebar = ({selected, setSelected, minPrice, maxPrice, setMinPrice, setMaxPrice}) => {
  const toggle = (name) => {
    setSelected(selected.includes(name) ? selected.filter((i) => i !== name) : [...selected, name])
  }

  const check = "w-3.5 h-3.5 accent-[#FF624C] cursor-pointer"

  return (
    <aside className='bg-soft rounded-[10px] px-6 w-full'>
      <Box title='Categories'>
        <div className='flex flex-col gap-3'>
          {CategoryData.map((item) => (
            <label key={item} className='flex items-center gap-3 text-sm cursor-pointer'>
              <input type='checkbox' className={check} checked={selected.includes(item)} onChange={() => toggle(item)}/>
              <span className={selected.includes(item) ? 'font-bold' : ''}>{item}</span>
            </label>
          ))}
        </div>
      </Box>
      <Box title='Brands'>
        <div className='flex flex-col gap-3'>
          {brands.map((item) => (
            <label key={item.name} className='flex items-center gap-3 text-sm cursor-pointer'>
              <input type='checkbox' className={check}/>
              <span className='flex-1'>{item.name}</span>
              <span className='text-xs'>( {item.count} )</span>
            </label>
          ))}
        </div>
        <p className='mt-5 text-sm font-bold underline cursor-pointer'>More Brands</p>
      </Box>
      <Box title='Price'>
        <div className='flex gap-3'>
          <input type='number' value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))}
            className='w-1/2 border border-ink/30 rounded-[10px] px-3 py-3 text-xs text-center bg-transparent outline-none focus:border-brand'/>
          <input type='number' value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
            className='w-1/2 border border-ink/30 rounded-[10px] px-3 py-3 text-xs text-center bg-transparent outline-none focus:border-brand'/>
        </div>
        <input type='range' min='0' max='10000' value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
          className='w-full mt-6 accent-[#FF624C]'/>
      </Box>
    </aside>
  )
}

export default ShopSidebar
