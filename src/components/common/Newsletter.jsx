import React, { useState } from 'react'
import { toast } from 'react-toastify'
import Image from './Image'
import Input from './Input'
import PrimaryButton from './PrimaryButton'

const Newsletter = ({type = 'form'}) => {
  const [email, setEmail] = useState('')

   const handleSubscribe = () => {
    if (!email.trim()) {
      toast.error('Please enter your email address')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error('Please enter a valid email address')
      return
    }
    toast.success('Subscribed successfully!')
    setEmail('')
  }

  return (
    <section className='py-10 md:py-16'>
      <div className='max-w-[1520px] mx-auto px-4 md:px-6 2xl:px-0'>
        <div className='relative rounded-[15px] overflow-hidden bg-ph min-h-[320px] md:min-h-[420px] lg:min-h-[531px] flex items-center'>
          <Image name='newsletter' alt='newsletter' className='absolute inset-0 w-full h-full object-cover'/>
          <div className='absolute inset-0 bg-linear-to-r from-soft via-soft/80 to-transparent'></div>
          <div className='relative z-10 px-6 md:px-20 py-10 w-full md:w-1/2 lg:w-[45%]'>
            <h2 className='font-poppins font-semibold text-2xl md:text-4xl leading-tight'>
              {type === 'form' ? 'Get Our Updates' : <>Get Up-to-Date<br/>Gadget Technology</>}
            </h2>
            <p className='mt-4 text-sm md:text-base leading-6'>
              Browse our wide selection of electronics and find the perfect promo for you from newsletter.
            </p>
            {type === 'form' ? (
              <div className='mt-6 flex flex-col gap-4'>
                <Input type='email' name='email' placeholder='Enter your email address ...' onChange={(e)=>setEmail(e.target.value)} value={email}
                  className='w-full bg-white/70 border border-ink/50 rounded-[10px] px-5 py-4 text-sm outline-none focus:border-brand'/>
                <PrimaryButton label='Subscribe' onClick={handleSubscribe} className='!text-base !px-8 !py-3'/>
              </div>
            ) : (
              <PrimaryButton label='Shop Now' url='/shop' className='mt-6 !text-base !px-8 !py-3'/>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
