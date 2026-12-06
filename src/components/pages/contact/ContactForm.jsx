import React, { useState } from 'react'
import { toast } from 'react-toastify'
import PrimaryButton from '../../common/PrimaryButton'

const field = "w-full border border-line rounded-[10px] px-5 py-4 text-sm bg-white outline-none focus:border-brand"

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Name is required'
    if (!form.email.trim()) err.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) err.email = 'Please enter a valid email address'
    if (!form.message.trim()) err.message = 'Message is required'
    setErrors(err)
    if (Object.keys(err).length > 0) return
    toast.success('Message sent successfully!')
    setForm({ name: '', phone: '', email: '', message: '' })
  }

  const label = "block font-poppins font-semibold text-sm mb-2"

  return (
    <form onSubmit={handleSubmit}>
      <h1 className='font-poppins font-semibold text-3xl md:text-4xl'>Contact Us</h1>
      <p className='mt-3 text-sm'>Have any questions for us? Don't hesitate to contact us.</p>

      <div className='mt-8 flex flex-col gap-5'>
        <div>
          <label className={label}>Name <span className='text-brand'>*</span></label>
          <input name='name' value={form.name} onChange={handleChange} placeholder='Amelia Robert Watson' className={field}/>
          {errors.name && <p className='text-brand text-xs mt-2'>{errors.name}</p>}
        </div>
        <div className='grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-5'>
          <div>
            <label className={label}>Phone Number</label>
            <input name='phone' value={form.phone} onChange={handleChange} placeholder='+123 456 7890' className={field}/>
          </div>
          <div>
            <label className={label}>Email Address <span className='text-brand'>*</span></label>
            <input name='email' value={form.email} onChange={handleChange} placeholder='amelia.watson@eshop.com' className={field}/>
            {errors.email && <p className='text-brand text-xs mt-2'>{errors.email}</p>}
          </div>
        </div>
        <div>
          <label className={label}>Message <span className='text-brand'>*</span></label>
          <textarea name='message' value={form.message} onChange={handleChange} rows='6' placeholder='Enter your message ...' className={`${field} resize-none`}></textarea>
          {errors.message && <p className='text-brand text-xs mt-2'>{errors.message}</p>}
        </div>
        <PrimaryButton type='submit' label='Submit' className='!text-base !px-8 !py-3'/>
      </div>
    </form>
  )
}

export default ContactForm
