import React, { useEffect, useState } from 'react'
import SliderComponent from 'react-slick'
import Container from '../../common/Container'
import Image from '../../common/Image'
import Rating from '../../common/Rating'
import PrimaryButton from '../../common/PrimaryButton'
import { NextArrow } from '../../common/SliderArrows'
import { DealData } from '../../../dummyData/ProductData'

const Slider = SliderComponent.default || SliderComponent

const endTime = Date.now() + 3 * 24 * 60 * 60 * 1000

const SaleCountdown = () => {
  const [left, setLeft] = useState(endTime - Date.now())

  useEffect(() => {
    const timer = setInterval(() => setLeft(Math.max(endTime - Date.now(), 0)), 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = (n) => String(n).padStart(2, '0')
  const time = [
    { label: 'Days', value: pad(Math.floor(left / 86400000)) },
    { label: 'Hours', value: pad(Math.floor(left / 3600000) % 24) },
    { label: 'Minutes', value: pad(Math.floor(left / 60000) % 60) },
    { label: 'Seconds', value: pad(Math.floor(left / 1000) % 60) },
  ]

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <span />,
    nextArrow: <NextArrow />,
    responsive: [{ breakpoint: 640, settings: { slidesToShow: 1 } }],
  }

  return (
    <section className='bg-soft py-10 md:py-20 my-10'>
      <Container>
        <div className='grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 items-center'>
          <div className='lg:pl-24'>
            <h2 className='font-poppins font-semibold text-4xl md:text-5xl'>Spring Sale</h2>
            <div className='mt-8 flex items-start gap-3 md:gap-5'>
              {time.map((item, index) => (
                <React.Fragment key={item.label}>
                  <div className='text-center'>
                    <p className='font-poppins font-semibold text-3xl md:text-4xl text-brand'>{item.value}</p>
                    <p className='text-sm mt-1'>{item.label}</p>
                  </div>
                  {index !== 3 && <span className='font-poppins font-semibold text-3xl md:text-4xl text-brand'>:</span>}
                </React.Fragment>
              ))}
            </div>
            <PrimaryButton label='Shop Now' url='/shop' className='mt-12 !text-base !px-8 !py-3'/>
            <div className='hidden lg:grid grid-cols-4 gap-5 w-fit mt-16'>
              {Array.from({ length: 16 }).map((_, i) => <span key={i} className='w-3 h-3 rounded-full bg-white'></span>)}
            </div>
          </div>

          <div className='relative min-w-0'>
            <Slider {...settings}>
              {DealData.map((item, index) => (
                <div key={item.id}>
                  <div className={`${index % 2 === 0 ? 'bg-white' : 'bg-[#EAEAEA]'} rounded-[10px] p-6 md:p-8 h-full`}>
                    <div className='relative'>
                      <Image name={item.image} alt={item.title} className='w-full aspect-square object-cover'/>
                      <span className='absolute top-0 right-0 w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand text-white font-poppins font-semibold flex items-center justify-center md:text-lg'>{item.discount}%</span>
                    </div>
                    <p className='mt-6 text-xs tracking-[0.2em] uppercase'>{item.category}</p>
                    <h3 className={`mt-3 font-poppins font-semibold text-sm md:text-base line-clamp-2 ${index === 0 ? 'text-brand underline' : ''}`}>{item.title}</h3>
                    <Rating rating={item.rating} count={item.reviews} className='mt-2'/>
                    <div className='mt-4 flex items-center gap-3'>
                      <span className='font-poppins font-semibold text-lg md:text-xl text-brand'>${item.price}</span>
                      <span className='text-xs line-through opacity-60'>${item.oldPrice}</span>
                    </div>
                    <div className='mt-5 h-6 rounded-full bg-[#DDDDDD] overflow-hidden relative'>
                      <div className={`h-full rounded-full ${index === 0 ? 'bg-ink' : 'bg-brand'}`} style={{ width: `${item.percent}%` }}></div>
                      <span className='absolute inset-0 flex items-center justify-center text-white text-xs font-bold'>{item.stock}</span>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default SaleCountdown
