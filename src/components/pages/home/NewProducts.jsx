import React, { useState } from 'react'
import Container from '../../common/Container'
import SectionHeading from '../../common/SectionHeading'
import ProductCard from '../../common/ProductCard'
import { ProductData } from '../../../dummyData/ProductData'
import { CategoryData } from '../../../dummyData/NavData'

const NewProducts = () => {
  const [visible, setVisible] = useState(5)

  return (
    <section className='py-10 md:py-16'>
      <Container>
        <SectionHeading title='New Products'>
          <div className='flex items-center gap-2 text-sm'>
            <span>Sorting:</span>
            <select className='text-brand font-bold bg-transparent outline-none cursor-pointer'>
              <option>All Categories</option>
              {CategoryData.map((item, index) => <option key={index}>{item}</option>)}
            </select>
          </div>
        </SectionHeading>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4'>
          {ProductData.slice(5, 5 + visible).map((item) => <ProductCard key={item.id} item={item} />)}
        </div>
        {visible < 10 && (
          <div className='flex justify-center mt-10'>
            <button onClick={() => setVisible(10)}
              className='border border-brand text-brand font-bold px-10 py-3 rounded-[10px] hover:bg-brand hover:text-white transition-all duration-300 cursor-pointer'>
              Load More
            </button>
          </div>
        )}
      </Container>
    </section>
  )
}

export default NewProducts
