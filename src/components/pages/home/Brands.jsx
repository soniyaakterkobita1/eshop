import React from 'react'
import Container from '../../common/Container'

const brands = ['SAMSUNG', 'OpenAI', 'amazon', 'Tencent 腾讯', 'Spotify']

const Brands = () => {
  return (
    <section className='py-8'>
      <Container>
        <div className='flex flex-wrap items-center justify-center md:justify-between gap-x-10 gap-y-6'>
          {brands.map((item) => (
            <span key={item} className='font-poppins font-bold text-xl md:text-2xl text-ink/70'>{item}</span>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Brands
