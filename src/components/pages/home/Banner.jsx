import React from 'react'
import Container from '../../common/Container'
import Image from '../../common/Image'
import PrimaryButton from '../../common/PrimaryButton'

const Banner = () => {
  return (
    <section className='pt-6 md:pt-8'>
      <Container>
        <div className='relative rounded-[15px] overflow-hidden bg-ph h-[420px] md:h-[600px] flex items-center'>
          <Image name='hero' alt='banner' className='absolute inset-0 w-full h-full object-cover'/>
          <div className='relative z-10 px-6 md:px-24 max-w-[700px]'>
            <h1 className='font-poppins font-bold text-4xl md:text-5xl lg:text-[56px] leading-tight lg:leading-[68px]'>
              Your One-Stop<br/>Electronic Market
            </h1>
            <p className='mt-5 text-base md:text-xl leading-7 md:leading-[30px] opacity-75 max-w-[514px]'>
              Welcome to e-shop, a place where you can buy everything about electronics. Sale every day!
            </p>
            <PrimaryButton label='Shop Now' url='/shop' className='mt-8 md:mt-12'/>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Banner
