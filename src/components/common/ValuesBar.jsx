import React from 'react'
import { HeadphoneIcon, SecurityIcon, DeliveryIcon, ReturnIcon } from './FigmaIcons'
import Container from './Container'

const values = [
  { icon: HeadphoneIcon, title: 'Responsive', text: 'Customer service available 24/7' },
  { icon: SecurityIcon, title: 'Secure', text: 'Certified marketplace since 2017' },
  { icon: DeliveryIcon, title: 'Shipping', text: 'Free, fast, and reliable worldwide' },
  { icon: ReturnIcon, title: 'Transparent', text: 'Hassle-free return policy' },
]

const ValuesBar = () => {
  return (
    <section className='py-8 border-b border-line'>
      <Container>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {values.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className='flex items-center gap-4'>
                <Icon className='shrink-0' />
                <div>
                  <h4 className='font-poppins font-semibold text-sm'>{item.title}</h4>
                  <p className='text-xs mt-1'>{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default ValuesBar