import React from 'react'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import Newsletter from '../../components/common/Newsletter'
import ContactMap from '../../components/pages/contact/ContactMap'
import ContactForm from '../../components/pages/contact/ContactForm'

const ContactIndex = () => {
  return (
    <div>
      <section className='pt-8 md:pt-12'>
        <Container>
          <ContactMap/>
          <div className='mt-10'>
            <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Contact'}]}/>
          </div>
          <div className='mt-8 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-14 items-start'>
            <ContactForm/>
            <div className='bg-soft rounded-[15px] p-6 md:p-8 lg:mt-8'>
              <h3 className='font-poppins font-semibold text-xl'>Let's Keep in Touch!</h3>
              <p className='mt-3 text-sm text-ink/60 leading-6'>We would love to hear from you. Contact us for any inquiries you might have for us.</p>
              <div className='mt-6 flex flex-col gap-4 text-sm font-bold'>
                <p className='flex items-center gap-4'><FiPhone/> +1 (555) 123-4567</p>
                <p className='flex items-center gap-4'><FiMail/> information@eshop.com</p>
                <p className='flex items-center gap-4'><FiMapPin/> 123 Main Street, Suite 105, Anytown USA</p>
              </div>
              <h4 className='mt-8 inline-block font-poppins font-semibold text-sm pb-1 border-b-2 border-brand'>Opening Hours</h4>
              <div className='mt-4 flex flex-col gap-3 text-xs'>
                <p><b>MON to FRI:</b> &nbsp; 08:00 AM - 04:00 PM</p>
                <p><b>SAT to SUN:</b> &nbsp; 09:00 AM - 03:00 PM</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <Newsletter type='cta'/>
    </div>
  )
}

export default ContactIndex
