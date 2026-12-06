import React from 'react'
import Container from '../../common/Container'
import SectionHeading from '../../common/SectionHeading'
import Image from '../../common/Image'
import { BlogData } from '../../../dummyData/ProductData'

const BlogSection = () => {
  return (
    <section className='py-10 md:py-16'>
      <Container>
        <div className='mb-2'>
          <SectionHeading title='Tech Talk' url='/blog' />
        </div>
        <p className='-mt-5 mb-8 text-sm'>Stay up to date with the latest news, reviews, and insights from our experts.</p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {BlogData.map((item) => (
            <div key={item.id} className='group border border-transparent hover:border-line rounded-[10px] p-4 transition-all duration-300 cursor-pointer'>
              <Image name={item.image} alt={item.title} className='w-full aspect-[4/3] object-cover'/>
              <h3 className='mt-5 font-poppins font-semibold text-lg leading-7 group-hover:text-brand'>{item.title}</h3>
              <div className='mt-4 flex items-center justify-between text-xs'>
                <span className='bg-brand text-white font-bold px-3 py-1 rounded-[5px]'>{item.tag}</span>
                <span className='flex items-center gap-2'><span className='w-2 h-2 rounded-full bg-ink'></span>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default BlogSection
