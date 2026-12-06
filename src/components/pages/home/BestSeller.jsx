import React from 'react'
import Container from '../../common/Container'
import SectionHeading from '../../common/SectionHeading'
import ProductCard from '../../common/ProductCard'
import PrimaryButton from '../../common/PrimaryButton'
import Image from '../../common/Image'
import { ProductData } from '../../../dummyData/ProductData'

const BestSeller = () => {
  return (
    <section className='py-10 md:py-16'>
      <Container>
        <div className='grid grid-cols-1 lg:grid-cols-[2.3fr_1fr] gap-6'>
          <div>
            <SectionHeading title='Best Seller' />
            <div className='grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4'>
              {ProductData.slice(7, 13).map((item) => <ProductCard key={item.id} item={item} />)}
            </div>
          </div>
          <div className='relative rounded-[15px] overflow-hidden bg-soft min-h-[320px] lg:min-h-0 lg:mt-16 flex items-start'>
            <Image name='best-seller-banner' alt='banner' className='absolute inset-0 w-full h-full object-cover'/>
            <div className='relative z-10 p-8 md:p-10'>
              <h3 className='font-poppins font-semibold text-3xl md:text-4xl leading-tight'>Buy One,<br/>Get One Free!</h3>
              <p className='mt-4 text-sm leading-6'>50% off Gadget for all headphones & speakers.</p>
              <PrimaryButton label='Shop Now' url='/shop' className='mt-6 !text-base !px-8 !py-3'/>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default BestSeller
