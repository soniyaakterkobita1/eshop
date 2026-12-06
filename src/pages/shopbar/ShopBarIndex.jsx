import React, { useState } from 'react'
import { BsGrid, BsListUl } from 'react-icons/bs'
import { FiChevronLeft, FiChevronRight, FiChevronDown } from 'react-icons/fi'
import Container from '../../components/common/Container'
import ProductCard from '../../components/common/ProductCard'
import { ProductData } from '../../dummyData/ProductData'
import { CategoryData } from '../../dummyData/NavData'

const selectStyle = "appearance-none w-full border border-line rounded-[5px] px-4 py-3 pr-9 text-xs bg-white outline-none cursor-pointer"

const Select = ({children, className}) => (
  <div className={`relative ${className || ''}`}>
    <select className={selectStyle}>{children}</select>
    <FiChevronDown className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs'/>
  </div>
)

// ওপরে অনুভূমিক ফিল্টার বারসহ প্রোডাক্ট গ্রিড
const ShopBarIndex = () => {
  const [page, setPage] = useState(3)
  const pages = [1, 2, 3, '...', 10]
  const products = [...ProductData, ...ProductData.slice(0, 4)]

  return (
    <section className='py-8 md:py-12'>
      <Container>
        <h1 className='font-poppins font-semibold text-3xl md:text-4xl'>Products</h1>

        <div className='mt-6 flex flex-wrap items-center gap-3 md:gap-4'>
          <Select className='w-full sm:w-44'><option>All Categories</option>{CategoryData.map((c) => <option key={c}>{c}</option>)}</Select>
          <Select className='w-[47%] sm:w-40'><option>Popularity</option><option>Newest</option><option>Rating</option></Select>
          <Select className='w-[47%] sm:w-44'><option>$1,000 - $2,500</option><option>$0 - $1,000</option><option>$2,500+</option></Select>
          <Select className='w-full sm:w-40'><option>All Brands</option><option>Apple</option><option>Samsung</option><option>ASUS</option></Select>
          <p className='text-xs'>Showing 1 - 20 of 200 results.</p>
          <div className='flex gap-2 ml-auto'>
            <span className='w-10 h-10 rounded-[5px] bg-brand text-white flex items-center justify-center cursor-pointer'><BsGrid/></span>
            <span className='w-10 h-10 rounded-[5px] border border-line flex items-center justify-center cursor-pointer'><BsListUl/></span>
          </div>
        </div>

        <div className='mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4'>
          {products.map((item, index) => <ProductCard key={index} item={item} />)}
        </div>

        <div className='flex items-center justify-center gap-3 md:gap-6 mt-14'>
          <FiChevronLeft className='cursor-pointer' onClick={() => setPage(Math.max(1, page - 1))}/>
          {pages.map((item, index) => (
            <button key={index} onClick={() => typeof item === 'number' && setPage(item)}
              className={`w-9 h-9 rounded-[5px] text-sm font-bold cursor-pointer ${page === item ? 'bg-brand text-white' : ''}`}>{item}</button>
          ))}
          <FiChevronRight className='cursor-pointer' onClick={() => setPage(Math.min(10, page + 1))}/>
        </div>
      </Container>
    </section>
  )
}

export default ShopBarIndex
