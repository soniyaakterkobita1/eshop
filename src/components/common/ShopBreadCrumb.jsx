import React from 'react'
import { NavLink } from 'react-router-dom'

// items = [{label:'Home', url:'/'}, {label:'Cart'}]  (শেষেরটা bold হবে)
const ShopBreadCrumb = ({items}) => {
  return (
    <div className='flex flex-wrap items-center gap-3 text-sm'>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index !== 0 && <span className='h-4 w-px bg-ink/30'></span>}
          {index === items.length - 1
            ? <span className='font-bold'>{item.label}</span>
            : <NavLink to={item.url || '#'} className='hover:text-brand'>{item.label}</NavLink>}
        </React.Fragment>
      ))}
    </div>
  )
}

export default ShopBreadCrumb
