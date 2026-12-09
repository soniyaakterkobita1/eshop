import React, { useRef, useState } from 'react'
import Container from '../common/Container'
import { NavLink } from 'react-router-dom'
import { HiMiniBars3BottomLeft } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { FiShoppingCart, FiUser, FiPhone, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaInstagram, FaAngleDown } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { NavData, NavRightData, CategoryData, TopBarData, profileDropdownData, LanguageData, CurrencyData, ProductMenuData } from '../../dummyData/NavData'
import { ProductData } from '../../dummyData/ProductData'
import TopDropdown from '../common/TopDropdown'
import useOutsideClick from '../../hooks/useOutsideClick'
import { ToastContainer } from 'react-toastify'


const Navber = () => {
  const [showCategory, setShowCategory] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const categoryRef = useRef(null)
  const profileRef = useRef(null)
  const [showProducts, setShowProducts] = useState(false)
  const [showMobileProducts, setShowMobileProducts] = useState(false)
  const productsRef = useRef(null)


  useOutsideClick(categoryRef, () => setShowCategory(false))
  useOutsideClick(profileRef, () => setShowProfile(false))
  useOutsideClick(productsRef, () => setShowProducts(false))

  const barLink = "text-white font-bold text-base"

  return (
    <header>
      <ToastContainer/>

     
      <div className='relative z-30 bg-white'>

        <div className='hidden lg:block border-b border-ink/25'>
          <Container>
            <div className='flex items-center justify-between h-12 text-sm'>
              <div className='flex items-center gap-4'>
                <div className='flex items-center gap-2'><FiMapPin /> {TopBarData.address}</div>
                <span className='h-8 w-px bg-ink/25'></span>
                <div className='flex items-center gap-2'><FiPhone /> {TopBarData.phone}</div>
              </div>
              <div className='flex items-center gap-4'>
                <TopDropdown items={CurrencyData} />
                <span className='h-8 w-px bg-ink/25'></span>
                <TopDropdown items={LanguageData} showFlag />
                <span className='h-8 w-px bg-ink/25'></span>
                <div className='flex items-center gap-4'>
                  <FaFacebookF className='cursor-pointer'/>
                  <FaTwitter className='cursor-pointer'/>
                  <FaInstagram className='cursor-pointer'/>
                </div>
              </div>
            </div>
          </Container>
        </div>

        <Container>
          <div className='flex items-center justify-between gap-4 py-5 lg:py-10'>
            <NavLink to="/" className='font-poppins font-bold text-2xl lg:text-[32px] leading-10'>
              e-shop<span className='text-brand'>.</span>
            </NavLink>

            <div className='hidden lg:flex items-center gap-12'>
              <div className='relative w-83'>
                <input type='text' name='search' placeholder='Search Products ...'
                  className='w-full h-14 bg-white text-ink border border-ink/50 rounded-[10px] pl-6 pr-12 text-sm outline-none focus:border-ink'/>
                <IoSearch className='absolute right-5 top-1/2 -translate-y-1/2 text-ink'/>
              </div>
              <NavLink to='/cart' className='flex items-center gap-3'>
                <div className='relative'>
                  <FiShoppingCart className='text-[28px]'/>
                  <span className='absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-brand'></span>
                </div>
                <div className='text-base leading-6'><p>Cart</p><p className='font-bold'>$ 150,00</p></div>
              </NavLink>
              <span className='h-8 w-px bg-ink/50'></span>
              <div ref={profileRef} className='relative'>
                <div onClick={() => setShowProfile(!showProfile)} className='flex items-center gap-3 cursor-pointer'>
                  <FiUser className='text-[28px]'/>
                  <div className='text-base leading-6'><p>User</p><p className='font-bold'>Account</p></div>
                </div>
                {showProfile && (
                  <div className='absolute right-0 top-full mt-4 w-40 bg-white text-ink shadow-xl rounded-[10px] z-30 overflow-hidden'>
                    {profileDropdownData.map((item) => (
                      <NavLink key={item.id} to={item.url} onClick={() => setShowProfile(false)}
                        className='block px-5 py-3 text-sm border-b last:border-b-0 border-line'>{item.label}</NavLink>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className='flex items-center gap-5 lg:hidden'>
              <NavLink to='/cart'><FiShoppingCart className='text-2xl'/></NavLink>
              <NavLink to='/login'><FiUser className='text-2xl'/></NavLink>
              {showMobileMenu
                ? <IoMdClose className='text-3xl cursor-pointer' onClick={() => setShowMobileMenu(false)}/>
                : <HiMiniBars3BottomLeft className='text-3xl cursor-pointer' onClick={() => setShowMobileMenu(true)}/>}
            </div>
          </div>
        </Container>
      </div>

      <div className='lg:hidden px-4 pb-4 bg-white'>
        <div className='relative'>
          <input type='text' placeholder='Search Products ...' className='w-full h-12 border border-ink/50 rounded-[10px] pl-5 pr-12 text-sm outline-none'/>
          <IoSearch className='absolute right-5 top-1/2 -translate-y-1/2'/>
        </div>
      </div>

      <div className='bg-brand relative z-20'>
        <Container>
          <div className='hidden lg:flex items-center justify-between h-18'>
            <div className='flex items-center gap-12'>
              <div ref={categoryRef} className='relative'>
                <button onClick={() => setShowCategory(!showCategory)} className={`${barLink} flex items-center gap-4 cursor-pointer`}>
                  <HiMiniBars3BottomLeft className='text-xl'/> All Categories
                </button>
                {showCategory && (
                  <ul className='absolute left-0 top-full mt-6 w-72 bg-white text-ink shadow-xl rounded-[10px] overflow-hidden'>
                    {CategoryData.map((item, index) => (
                      <li key={index}>
                        <NavLink to='/shop' onClick={() => setShowCategory(false)} className='block px-5 py-3 text-sm border-b last:border-b-0 border-line'>{item}</NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
               {NavData.map((item) => (
                item.label === 'Products' ? (
                  <div key={item.id} ref={productsRef} className='relative'>
                    <button onClick={() => setShowProducts(!showProducts)} className={`${barLink} flex items-center gap-2 cursor-pointer`}>
                      Products <FaAngleDown className={`text-xs transition-all duration-300 ${showProducts ? 'rotate-180' : ''}`}/>
                    </button>
                    {showProducts && (
                      <div className='absolute left-0 top-full mt-6 w-[560px] bg-white text-ink shadow-xl rounded-[10px] p-6 grid grid-cols-2 gap-8'>
                        <div>
                          <h4 className='font-poppins font-semibold text-sm mb-3'>Shop</h4>
                          {ProductMenuData.map((menu) => (
                            <NavLink key={menu.id} to={menu.url} onClick={() => setShowProducts(false)} className='block text-sm py-2'>{menu.label}</NavLink>
                          ))}
                        </div>
                        <div>
                          <h4 className='font-poppins font-semibold text-sm mb-3'>Popular Products</h4>
                          {ProductData.slice(0, 5).map((product) => (
                            <NavLink key={product.id} to={`/product/${product.id}`} onClick={() => setShowProducts(false)} className='block text-sm py-2 truncate'>{product.title}</NavLink>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink key={item.id} to={item.url} className={barLink}>{item.label}</NavLink>
                )
              ))}
            </div>
            <div className='flex items-center gap-12'>
              {NavRightData.map((item) => (
                <NavLink key={item.id} to={item.url} className={barLink}>{item.label}</NavLink>
              ))}
            </div>
          </div>

          {showMobileMenu && (
            <div className='lg:hidden py-4 flex flex-col gap-4'>
                            {[{ id: 0, label: 'Home', url: '/' }, ...NavData, ...NavRightData].map((item) => (
                item.label === 'Products' ? (
                  <div key={item.id + item.label}>
                    <button onClick={() => setShowMobileProducts(!showMobileProducts)} className={`${barLink} flex items-center gap-2 cursor-pointer`}>
                      Products <FaAngleDown className={`text-xs transition-all duration-300 ${showMobileProducts ? 'rotate-180' : ''}`}/>
                    </button>
                    {showMobileProducts && (
                      <div className='mt-3 ml-4 flex flex-col gap-3'>
                        {ProductMenuData.map((menu) => (
                          <NavLink key={menu.id} to={menu.url} onClick={() => setShowMobileMenu(false)} className='text-white text-sm'>{menu.label}</NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink key={item.id + item.label} to={item.url} onClick={() => setShowMobileMenu(false)} className={barLink}>{item.label}</NavLink>
                )
              ))}
            </div>
          )}
          {!showMobileMenu && <div className='lg:hidden h-3'></div>}
        </Container>
      </div>
    </header>
  )
}

export default Navber