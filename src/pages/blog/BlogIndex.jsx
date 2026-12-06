import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight, FiUser, FiClock } from 'react-icons/fi'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import Image from '../../components/common/Image'
import BlogSidebar from '../../components/pages/blog/BlogSidebar'
import { BlogPosts } from '../../dummyData/BlogData'

const BlogIndex = () => {
  const [page, setPage] = useState(3)
  const pages = [1, 2, 3, '...', 10]

  return (
    <section className='py-8 md:py-12'>
      <Container>
        {/* হিরো */}
        <div className='relative bg-soft rounded-[15px] overflow-hidden h-[220px] md:h-[400px] lg:h-[500px] flex items-center'>
          <Image name='blog-hero' alt='blog' className='absolute inset-0 w-full h-full object-cover'/>
          <div className='relative z-10 px-6 md:px-20'>
            <h1 className='font-poppins font-bold text-3xl md:text-5xl'>Tech Talk Blog</h1>
            <div className='mt-4'><ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Blog'}]}/></div>
          </div>
        </div>

        <div className='mt-10 grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-8 lg:gap-14 items-start'>
          <div className='order-2 lg:order-1'><BlogSidebar/></div>

          <div className='order-1 lg:order-2'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {BlogPosts.map((item) => (
                <NavLink key={item.id} to={`/blog/${item.id}`} className='group block border border-transparent hover:border-line rounded-[10px] p-4 md:p-5 transition-all duration-300'>
                  <div className='relative'>
                    <Image name={item.image} alt={item.title} className='w-full aspect-[1.55/1] object-cover rounded-[5px]'/>
                    <span className='absolute top-3 left-3 bg-brand text-white text-xs font-bold px-3 py-1 rounded-[5px]'>{item.tag}</span>
                  </div>
                  <h3 className='mt-5 font-poppins font-semibold text-base md:text-lg leading-7 group-hover:text-brand'>{item.title}</h3>
                  <div className='mt-4 flex items-center gap-5 text-[11px]'>
                    <span className='flex items-center gap-2'><FiUser/> {item.author}</span>
                    <span className='flex items-center gap-2'><FiClock/> {item.date}</span>
                  </div>
                </NavLink>
              ))}
            </div>

            <div className='flex items-center justify-center gap-3 md:gap-6 mt-12'>
              <FiChevronLeft className='cursor-pointer' onClick={() => setPage(Math.max(1, page - 1))}/>
              {pages.map((item, index) => (
                <button key={index} onClick={() => typeof item === 'number' && setPage(item)}
                  className={`w-9 h-9 rounded-[5px] text-sm font-bold cursor-pointer ${page === item ? 'bg-brand text-white' : ''}`}>{item}</button>
              ))}
              <FiChevronRight className='cursor-pointer' onClick={() => setPage(Math.min(10, page + 1))}/>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default BlogIndex
