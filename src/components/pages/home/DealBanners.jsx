import React from 'react'
import Container from '../../common/Container'
import Image from '../../common/Image'
import PrimaryButton from '../../common/PrimaryButton'

const deals = [
  { id: 1, image: 'deal-1', title: <>Free Shipping<br/>Everywhere!</>, text: <>Special for orders over $500.00 worldwide.<br className='hidden md:block'/> Available throughout May & June 2023.</> },
  { id: 2, image: 'deal-2', title: <>Black Friday<br/>Clearance</>, text: 'Up to 80% promo for all products!' },
]

const DealBanners = () => {
  return (
    <section className='py-6 md:py-10'>
      <Container>
        <div className='grid grid-cols-1 lg:grid-cols-[900fr_594fr] gap-6'>
          {deals.map((item) => (
            <div key={item.id} className='relative rounded-[15px] overflow-hidden bg-soft min-h-[260px] md:min-h-[400px] lg:min-h-[500px] flex items-center'>
              <Image name={item.image} alt={item.id} className='absolute inset-0 w-full h-full object-cover'/>
              <div className='relative z-10 px-6 py-8 md:px-14'>
                <h3 className='font-poppins font-semibold text-2xl md:text-4xl leading-tight'>{item.title}</h3>
                <p className='mt-4 text-sm md:text-base leading-6'>{item.text}</p>
                <PrimaryButton label='Shop Now' url='/shop' className='mt-8 md:mt-12 !text-base md:!text-lg !px-10 !py-3.5'/>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default DealBanners