import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiMinus, FiPlus, FiTrash2, FiShare2 } from 'react-icons/fi'
import { toast } from 'react-toastify'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import Image from '../../components/common/Image'
import ValuesBar from '../../components/common/ValuesBar'
import Newsletter from '../../components/common/Newsletter'
import PrimaryButton from '../../components/common/PrimaryButton'
import { CartData } from '../../dummyData/ProductData'

const CartIndex = () => {
  const [items, setItems] = useState(CartData)
  const [coupon, setCoupon] = useState('')

  const changeQty = (id, value) => {
    setItems(items.map((item) => item.id === id ? { ...item, qty: Math.max(1, item.qty + value) } : item))
  }
  const removeItem = (id) => setItems(items.filter((item) => item.id !== id))
  const subTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const money = (n) => `$${n.toLocaleString('en-US')}.00`

  return (
    <div>
      <section className='py-8 md:py-12'>
        <Container>
          <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Cart'}]}/>
          <h1 className='mt-8 mb-8 font-poppins font-bold text-4xl md:text-5xl'>Your Cart</h1>

          {/* টেবিল হেডার */}
          <div className='hidden md:grid grid-cols-[2.2fr_1fr_1fr_1fr] bg-soft rounded-[10px] px-10 py-5 text-sm font-bold font-poppins uppercase'>
            <span>Product</span><span>Price</span><span>Qty</span><span>Total</span>
          </div>

          {items.length === 0 && <p className='py-20 text-center'>Your cart is empty.</p>}

          {items.map((item) => (
            <div key={item.id} className='group relative grid grid-cols-1 md:grid-cols-[2.2fr_1fr_1fr_1fr] gap-4 items-center border border-transparent hover:border-line rounded-[10px] px-4 md:px-5 py-5 transition-all duration-300'>
              <div className='flex gap-5 md:gap-10 items-center'>
                <Image name={item.image} alt={item.title} className='w-28 h-28 md:w-48 md:h-44 object-cover shrink-0'/>
                <div className='flex flex-col justify-between md:h-36'>
                  <div>
                    <p className='text-xs tracking-[0.2em] uppercase'>{item.category}</p>
                    <NavLink to={`/product/${item.id}`} className='block mt-3 font-poppins font-semibold text-sm md:text-base leading-6 group-hover:text-brand group-hover:underline'>{item.title}</NavLink>
                  </div>
                  <p className='text-xs mt-3'><b>Variant:</b> {item.variant}</p>
                </div>
              </div>
              <p className='font-poppins font-semibold text-sm md:text-base'><span className='md:hidden text-xs font-normal'>Price: </span>{money(item.price)}</p>
              <div className='flex items-center gap-3 text-sm'>
                <button onClick={() => changeQty(item.id, -1)} className='cursor-pointer'><FiMinus/></button>
                <span className='w-7 h-7 rounded-full bg-soft flex items-center justify-center font-bold text-xs'>{item.qty}</span>
                <button onClick={() => changeQty(item.id, 1)} className='cursor-pointer'><FiPlus/></button>
              </div>
              <p className='font-poppins font-semibold text-sm md:text-base'><span className='md:hidden text-xs font-normal'>Total: </span>{money(item.price * item.qty)}</p>

              <div className='absolute top-4 right-4 md:top-1/2 md:-translate-y-1/2 md:right-5 flex md:flex-col gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300'>
                <button onClick={() => removeItem(item.id)} className='w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center cursor-pointer'><FiTrash2/></button>
                <button className='w-10 h-10 rounded-full border border-brand text-brand flex items-center justify-center cursor-pointer hover:bg-brand hover:text-white'><FiShare2/></button>
              </div>
            </div>
          ))}

          {/* কুপন + সাব টোটাল */}
          <div className='mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start'>
            <div className='flex items-center justify-between border border-line rounded-[10px] px-5 py-4 gap-3 lg:max-w-[470px]'>
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder='Enter coupon code (ex: FIRSTPAY)' className='flex-1 min-w-0 text-xs outline-none bg-transparent'/>
              <button onClick={() => toast.info(coupon ? 'Coupon applied!' : 'Enter a coupon code')} className='font-bold text-sm underline cursor-pointer whitespace-nowrap'>Apply Code</button>
            </div>
            <div className='flex items-center justify-between bg-soft rounded-[10px] px-6 py-5 gap-3'>
              <span className='text-sm font-bold font-poppins uppercase'>Sub Total</span>
              <span className='font-poppins font-semibold text-xl text-brand'>{money(subTotal)}</span>
              <span className='text-[10px]'>( excl. shipping fee )</span>
            </div>
          </div>

          <div className='mt-6 flex flex-wrap items-center justify-end gap-4 md:gap-8'>
            <NavLink to='/shop' className='font-bold text-sm hover:text-brand'>Continue Shopping</NavLink>
            <PrimaryButton label='Update Cart' onClick={() => toast.success('Cart updated!')} className='!text-sm !px-8 !py-3.5'/>
            <PrimaryButton label='Checkout' url='/checkout' className='!text-sm !px-8 !py-3.5'/>
          </div>
        </Container>
      </section>
      <ValuesBar/>
      <Newsletter type='form'/>
    </div>
  )
}

export default CartIndex
