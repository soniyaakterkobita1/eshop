import React, { useState } from 'react'
import { BsGrid, BsListUl } from 'react-icons/bs'
import { FiChevronLeft, FiChevronRight, FiFilter } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'
import Container from '../../components/common/Container'
import ProductCard from '../../components/common/ProductCard'
import Newsletter from '../../components/common/Newsletter'
import ShopSidebar from '../../components/pages/shop/ShopSidebar'
import { ProductData } from '../../dummyData/ProductData'

const ShopIndex = () => {
  const [selected, setSelected] = useState([])
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(10000)
  const [sort, setSort] = useState('low')
  const [page, setPage] = useState(3)
  const [showFilter, setShowFilter] = useState(false)

  const toNumber = (price) => Number(price.replace(/,/g, ''))

  // ফিল্টার + সর্টিং
  let products = ProductData.filter((item) => {
    const price = toNumber(item.price)
    return price >= minPrice && price <= maxPrice
  })
  products = [...products].sort((a, b) => sort === 'low' ? toNumber(a.price) - toNumber(b.price) : toNumber(b.price) - toNumber(a.price))

  const pages = [1, 2, 3, '...', 10]

  return (
    <div>
      <section className='py-8 md:py-12'>
        <Container>
          <div className='grid grid-cols-1 lg:grid-cols-[355px_1fr] gap-8 lg:gap-10'>
            <div>
              <button onClick={() => setShowFilter(!showFilter)} className='lg:hidden flex items-center gap-2 bg-soft px-5 py-3 rounded-[10px] font-bold text-sm mb-4 cursor-pointer'>
                <FiFilter /> Filters
              </button>
              <div className={`${showFilter ? 'block' : 'hidden'} lg:block`}>
                <ShopSidebar selected={selected} setSelected={setSelected} minPrice={minPrice} maxPrice={maxPrice} setMinPrice={setMinPrice} setMaxPrice={setMaxPrice}/>
              </div>
            </div>

            <div>
              <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8'>
                <div>
                  <h1 className='font-poppins font-semibold text-3xl md:text-4xl'>Products</h1>
                  <p className='text-xs mt-3'>Showing 1 - {products.length} of 160 results.</p>
                </div>
                <div className='flex flex-wrap items-center gap-4 md:gap-6 text-xs'>
                  <div className='flex items-center gap-2'>
                    <span>Sort by</span>
                    <select className='text-brand font-bold bg-transparent outline-none cursor-pointer'>
                      <option>Popularity</option><option>Newest</option><option>Rating</option>
                    </select>
                  </div>
                  <select value={sort} onChange={(e) => setSort(e.target.value)} className='border-l border-ink/30 pl-4 text-brand font-bold bg-transparent outline-none cursor-pointer'>
                    <option value='low'>Price Low-to-High</option>
                    <option value='high'>Price High-to-Low</option>
                  </select>
                  <div className='flex gap-2 text-lg'>
                    <BsGrid className='text-brand cursor-pointer'/>
                    <NavLink to='/shop-bar' title='Horizontal filter view'><BsListUl className='cursor-pointer'/></NavLink>
                  </div>
                </div>
              </div>

              {products.length === 0 ? (
                <p className='py-20 text-center'>No products found in this price range.</p>
              ) : (
                <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4'>
                  {products.map((item) => <ProductCard key={item.id} item={item} />)}
                </div>
              )}

              {/* পেজিনেশন */}
              <div className='flex items-center justify-center gap-3 md:gap-6 mt-14'>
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
      <Newsletter type='form'/>
    </div>
  )
}

export default ShopIndex
