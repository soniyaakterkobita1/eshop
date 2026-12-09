import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiEye, FiEyeOff, FiCheck } from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import { FaGoogle, FaTwitter, FaFacebookF } from 'react-icons/fa'
import { toast } from 'react-toastify'

const field = "w-full bg-white rounded-[10px] px-6 py-5 text-base outline-none border border-transparent focus:border-brand"
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Switch = ({on, onClick}) => (
  <button type='button' onClick={onClick} className={`w-14 h-8 rounded-full p-1 shrink-0 transition-all duration-300 cursor-pointer ${on ? 'bg-brand' : 'bg-white'}`}>
    <span className={`block w-6 h-6 rounded-full transition-all duration-300 ${on ? 'bg-white translate-x-6' : 'bg-line'}`}></span>
  </button>
)
const AuthForm = ({mode}) => {
  const isRegister = mode === 'register'
  const [form, setForm] = useState({ email: '', password: '', username: '' })
  const [errors, setErrors] = useState({})
  const [showPass, setShowPass] = useState(false)
  const [news, setNews] = useState(true)
  const [notify, setNotify] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const strength = form.password.length >= 10 ? 'Perfect!' : form.password.length >= 6 ? 'Good' : form.password.length > 0 ? 'Weak' : ''

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.email.trim()) err.email = 'Email is required'
    else if (!emailRegex.test(form.email.trim())) err.email = 'Please enter a valid email address'
    if (!form.password) err.password = 'Password is required'
    else if (form.password.length < 6) err.password = 'Password must be at least 6 characters'
    if (isRegister && !form.username.trim()) err.username = 'Username is required'
    setErrors(err)
    if (Object.keys(err).length > 0) return
    toast.success(isRegister ? 'Account created successfully!' : 'Login Successfully!')
  }

  return (
    <div className='bg-soft rounded-[15px] p-6 md:p-10'>
      <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
        <div>
          <label className='block font-poppins font-semibold mb-3'>Email Address</label>
          <input name='email' value={form.email} onChange={handleChange} placeholder='amelia.watson@eshop.com' className={field}/>
          {errors.email && <p className='text-brand text-xs mt-2'>{errors.email}</p>}
        </div>
        <div>
          <label className='block font-poppins font-semibold mb-3'>Password</label>
          <div className='relative'>
            <input name='password' type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder='************' className={field}/>
            <button type='button' onClick={() => setShowPass(!showPass)} className='absolute right-6 top-1/2 -translate-y-1/2 text-xl cursor-pointer'>
              {showPass ? <FiEye/> : <FiEyeOff/>}
            </button>
          </div>
          {errors.password && <p className='text-brand text-xs mt-2'>{errors.password}</p>}
          {isRegister && strength && <p className='text-xs mt-3'><b>Password Strength:</b> {strength}</p>}
        </div>
        {isRegister && (
          <>
            <div>
              <label className='block font-poppins font-semibold mb-3'>Username</label>
              <div className='relative'>
                <input name='username' value={form.username} onChange={handleChange} placeholder='ameliawatson' className={field}/>
                {form.username && <FiCheck className='absolute right-6 top-1/2 -translate-y-1/2 text-brand text-xl'/>}
              </div>
              {errors.username && <p className='text-brand text-xs mt-2'>{errors.username}</p>}
            </div>
            <div className='flex flex-col gap-4'>
              <div className='flex gap-4'>
                <Switch on={news} onClick={() => setNews(!news)}/>
                <div><p className='font-bold text-sm'>Subscribe to Newsletter</p><p className='text-sm text-ink/70'>Get monthly new updates via email.</p></div>
              </div>
              <div className='flex gap-4'>
                <Switch on={notify} onClick={() => setNotify(!notify)}/>
                <div><p className='font-bold text-sm'>Receive Notification</p><p className='text-sm text-ink/70'>Get daily notification for promo & new products.</p></div>
              </div>
            </div>
          </>
        )}
        <button type='submit' className='mt-3 w-full bg-brand text-white font-bold text-lg py-4 rounded-[10px] border border-brand hover:bg-white hover:text-brand transition-all duration-300 cursor-pointer'>
          {isRegister ? 'Create Account' : 'Sign In'}
        </button>
      </form>

      <p className='mt-8 text-center text-sm'>
        {isRegister ? 'Already have an account? ' : "Don't have an account? "}
        <NavLink to={isRegister ? '/login' : '/registration'} className='font-bold hover:text-brand'>{isRegister ? 'Sign In' : 'Register'}</NavLink>
      </p>

      <div className='my-8 flex items-center gap-4 text-sm'>
        <span className='flex-1 h-px bg-ink/20'></span>or<span className='flex-1 h-px bg-ink/20'></span>
      </div>

      <div className='grid grid-cols-3 gap-4'>

        <button className='group bg-white rounded-[10px] py-5 flex items-center justify-center text-2xl cursor-pointer'>
          <FaGoogle className='group-hover:hidden'/>
          <FcGoogle className='hidden group-hover:block'/>
        </button>
        <button className='bg-white rounded-[10px] py-5 flex items-center justify-center text-2xl cursor-pointer transition-colors duration-[30ms] hover:text-[#1DA1F2]'>
          <FaTwitter/>
        </button>
        <button className='bg-white rounded-[10px] py-5 flex items-center justify-center text-2xl cursor-pointer transition-colors duration-[30ms] hover:text-[#1877F2]'>
          <FaFacebookF/>
        </button>
      </div>
    </div>
  )
}

export default AuthForm
