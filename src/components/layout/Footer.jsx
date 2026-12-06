import React from 'react'
import { NavLink } from 'react-router-dom'
import Container from '../common/Container'
import { CategoryData } from '../../dummyData/NavData'
import { FooterData } from '../../dummyData/ProductData'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

const Footer = () => {
  const crrYear = new Date().getFullYear()

  const title = "font-poppins font-semibold text-lg mb-5"
  const link = "text-sm leading-8 block"

  return (
    
    <footer className='group bg-white text-ink transition-all duration-500 hover:bg-ink hover:text-white'>
      <Container>
        <div className='pt-14 grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr_1fr] gap-10'>
          <div className='col-span-2 lg:col-span-1 flex flex-col justify-between gap-8'>
            <NavLink to='/' className='font-poppins font-bold text-[32px] leading-10'>
              e-shop<span className='text-brand'>.</span>
            </NavLink>
            <div className='text-sm flex flex-col gap-3'>
              <p className='flex items-center gap-3'><FiPhone/> +1 (555) 123-4567</p>
              <p className='flex items-center gap-3'><FiMail/> information@eshop.com</p>
              <p className='flex items-center gap-3'><FiMapPin/> 123 Main Street, Suite 105, Anytown USA</p>
            </div>
          </div>

          <div>
            <h4 className={title}>Links</h4>
            {FooterData.links.map((item, index) => <NavLink key={index} to='#' className={`${link} hover:text-brand`}>{item}</NavLink>)}
          </div>
          <div>
            <h4 className={title}>Supports</h4>
            {FooterData.supports.map((item, index) => <NavLink key={index} to='#' className={`${link} hover:text-brand`}>{item}</NavLink>)}
          </div>
          <div>
            <h4 className={title}>Categories</h4>
            {CategoryData.map((item, index) => <NavLink key={index} to='/shop' className={`${link} hover:text-brand`}>{item}</NavLink>)}
          </div>
          <div>
            <h4 className={title}>Payments</h4>
            <div className='flex items-center gap-4 text-sm font-bold italic mb-10'>
              <span className='text-[#1A1F71] group-hover:text-white'>VISA</span>
              <span className='flex'><i className='w-4 h-4 rounded-full bg-[#EB001B]'></i><i className='w-4 h-4 rounded-full bg-[#F79E1B] -ml-1.5'></i></span>
              <span> Pay</span>
              <span className='text-[#003087] group-hover:text-white'>PayPal</span>
            </div>
            <h4 className={title}>Follow Us</h4>
            {FooterData.follow.map((item, index) => <NavLink key={index} to='#' className={`${link} hover:text-brand`}>{item}</NavLink>)}
          </div>
        </div>

        <div className='mt-12 py-6 border-t border-ink/25 group-hover:border-white/30 flex flex-col sm:flex-row gap-2 justify-between text-xs'>
          <p>Copyright © {crrYear} E-Shop. All Rights Reserved.</p>
          <p>Privacy Policy | Terms & Condition | Sitemap</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
