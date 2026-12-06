import React, { useState } from 'react'
import { FaAngleDown } from 'react-icons/fa'
import Container from '../../common/Container'
import PrimaryButton from '../../common/PrimaryButton'
import { FaqData } from '../../../dummyData/ProductData'

const FaqSection = () => {
  const [open, setOpen] = useState(4)

  return (
    <section className='bg-soft py-10 md:py-20 my-10'>
      <Container>
        <div className='grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 items-center'>
          <div className='flex flex-col gap-5 order-2 lg:order-1'>
            {FaqData.map((item) => (
              <div key={item.id} onClick={() => setOpen(open === item.id ? 0 : item.id)}
                className={`bg-white rounded-[10px] p-5 md:p-6 cursor-pointer transition-all duration-300 ${open === item.id ? 'shadow-md' : ''}`}>
                <div className='flex items-center gap-4'>
                  <span className='w-5 h-5 rounded-full bg-brand shrink-0'></span>
                  <h4 className='font-poppins font-semibold text-base md:text-lg flex-1'>{item.question}</h4>
                  <FaAngleDown className={`transition-all duration-300 ${open === item.id ? 'rotate-180' : ''}`}/>
                </div>
                {open === item.id && <p className='mt-4 ml-9 text-sm leading-6'>{item.answer}</p>}
              </div>
            ))}
          </div>
          <div className='order-1 lg:order-2 lg:pl-10'>
            <div className='hidden lg:grid grid-cols-4 gap-3 w-fit mb-10 ml-auto'>
              {Array.from({ length: 12 }).map((_, i) => <span key={i} className={`w-2.5 h-2.5 rounded-full ${i === 5 ? 'bg-brand' : 'bg-ink'}`}></span>)}
            </div>
            <h2 className='font-poppins font-semibold text-3xl md:text-4xl leading-tight'>Frequently<br/>Asked Questions</h2>
            <p className='mt-4 text-sm leading-6'>Questions that get asked the most by our clients. Get any burning questions?</p>
            <PrimaryButton label='Ask A Question' url='/contacts' className='mt-6 !text-base !px-8 !py-3'/>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default FaqSection
