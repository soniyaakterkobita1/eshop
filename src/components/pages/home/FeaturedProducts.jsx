import React from 'react'
import SliderComponent from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Container from '../../common/Container'
import SectionHeading from '../../common/SectionHeading'
import ProductCard from '../../common/ProductCard'
import { PrevArrow, NextArrow } from '../../common/SliderArrows'
import { ProductData } from '../../../dummyData/ProductData'

const Slider = SliderComponent.default || SliderComponent

const FeaturedProducts = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  }

  return (
    <section className='py-10 md:py-16'>
      <Container>
        <SectionHeading title='Featured Products' />
        <div className='md:px-5'>
          <Slider {...settings}>
            {ProductData.slice(0, 8).map((item) => (
              <div key={item.id}><ProductCard item={item} /></div>
            ))}
          </Slider>
        </div>
      </Container>
    </section>
  )
}

export default FeaturedProducts
