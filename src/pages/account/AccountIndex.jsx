import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiBox, FiCreditCard, FiShoppingCart, FiHome, FiUser, FiLogOut, FiEye, FiEyeOff } from 'react-icons/fi'
import { toast } from 'react-toastify'
import Container from '../../components/common/Container'
import Image from '../../components/common/Image'

const menu = [
  { label: 'Orders', icon: FiBox, url: '/account' },
  { label: 'Wallet', icon: FiCreditCard, url: '/account' },
  { label: 'Cart', icon: FiShoppingCart, url: '/cart' },
  { label: 'Address', icon: FiHome, url: '/account' },
  { label: 'Account Details', icon: FiUser, url: '/account', active: true },
  { label: 'Log Out', icon: FiLogOut, url: '/login' },
]

const field = "w-full border border-line rounded-[10px] px-5 py-4 text-sm bg-white outline-none focus:border-brand"

const AccountIndex = () => {
  const [form, setForm] = useState({ firstName: 'Amelia Robert', lastName: 'Watson', email: 'amelia.watson@eshop.com', password: '12345678' })
  const [showPass, setShowPass] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <section className='py-8 md:py-12'>
      <Container>
        <div className='grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start'>
          {/* সাইডবার */}
          <aside className='border border-line rounded-[15px] p-6 md:p-8'>
            <Image name='avatar' alt='avatar' className='w-40 h-40 md:w-52 md:h-52 rounded-full object-cover mx-auto'/>
            <h3 className='mt-6 text-center font-poppins font-semibold text-xl'>{form.firstName}</h3>
            <p className='text-center text-[10px] text-ink/50 mt-1'>{form.email}</p>
            <div className='my-6 h-px bg-line'></div>
            <div className='flex flex-col gap-4'>
              {menu.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink key={item.label} to={item.url} className={`flex items-center gap-4 text-sm font-bold hover:text-brand ${item.active ? 'text-brand' : ''}`}>
                    <Icon className='text-xl'/> {item.label}
                  </NavLink>
                )
              })}
            </div>
          </aside>

          <div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div className='bg-soft rounded-[15px] p-6 md:p-10 cursor-pointer hover:shadow-md transition-all duration-300'>
                <h3 className='font-poppins font-semibold text-2xl md:text-3xl leading-snug'>Order<br/>Tracking</h3>
                <p className='mt-4 text-ink/60'>See your order history.</p>
              </div>
              <div className='bg-soft rounded-[15px] p-6 md:p-10 cursor-pointer hover:shadow-md transition-all duration-300'>
                <h3 className='font-poppins font-semibold text-2xl md:text-3xl leading-snug'>Billing<br/>Address</h3>
                <p className='mt-4 text-ink/60'>Set your billing address.</p>
              </div>
            </div>

            <h2 className='mt-10 inline-block font-poppins font-semibold text-2xl pb-2 border-b-2 border-brand'>Account Details</h2>
            <div className='mt-8 grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div><label className='block font-poppins font-semibold text-sm mb-2'>First Name</label><input name='firstName' value={form.firstName} onChange={handleChange} className={field}/></div>
              <div><label className='block font-poppins font-semibold text-sm mb-2'>Last Name</label><input name='lastName' value={form.lastName} onChange={handleChange} className={field}/></div>
              <div><label className='block font-poppins font-semibold text-sm mb-2'>Email Address</label><input name='email' value={form.email} onChange={handleChange} className={field}/></div>
              <div>
                <label className='block font-poppins font-semibold text-sm mb-2'>Password</label>
                <div className='relative'>
                  <input name='password' type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange} className={field}/>
                  <button type='button' onClick={() => setShowPass(!showPass)} className='absolute right-5 top-1/2 -translate-y-1/2 text-xl cursor-pointer'>{showPass ? <FiEye/> : <FiEyeOff/>}</button>
                </div>
              </div>
            </div>
            <button onClick={() => toast.success('Profile updated!')} className='mt-8 bg-brand text-white font-bold text-sm px-8 py-3.5 rounded-[10px] border border-brand hover:bg-transparent hover:text-brand transition-all duration-300 cursor-pointer'>Edit Profile</button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default AccountIndex
