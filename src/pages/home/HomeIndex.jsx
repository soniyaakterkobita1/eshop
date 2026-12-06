import React from 'react'
import Banner from '../../components/pages/home/Banner'
import ValuesBar from '../../components/common/ValuesBar'
import FeaturedProducts from '../../components/pages/home/FeaturedProducts'
import DealBanners from '../../components/pages/home/DealBanners'
import NewProducts from '../../components/pages/home/NewProducts'
import SaleCountdown from '../../components/pages/home/SaleCountdown'
import BestSeller from '../../components/pages/home/BestSeller'
import FaqSection from '../../components/pages/home/FaqSection'
import BlogSection from '../../components/pages/home/BlogSection'
import Brands from '../../components/pages/home/Brands'
import Newsletter from '../../components/common/Newsletter'

const HomeIndex = () => {
  return (
    <div>
      <Banner/>
      <ValuesBar/>
      <FeaturedProducts/>
      <DealBanners/>
      <NewProducts/>
      <SaleCountdown/>
      <BestSeller/>
      <FaqSection/>
      <BlogSection/>
      <Brands/>
      <Newsletter type='form'/>
    </div>
  )
}

export default HomeIndex
