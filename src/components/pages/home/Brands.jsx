import React from 'react'
import Container from '../../common/Container'
import { SamsungLogo, OpenAILogo, AmazonLogo, TencentLogo, SpotifyLogo } from '../../common/BrandLogos'

const brands = [SamsungLogo, OpenAILogo, AmazonLogo, TencentLogo, SpotifyLogo]

const Brands = () => {
  return (
    <section className='py-8'>
      <Container>
      
        <div className='flex flex-wrap items-center justify-center lg:justify-between gap-x-10 gap-y-8'>
          {brands.map((Logo, index) => (
            <Logo key={index} className='max-w-full' />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Brands