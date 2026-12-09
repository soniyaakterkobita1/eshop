import React, { useState } from 'react'
import { useParams, NavLink, useNavigate } from 'react-router-dom'
import { FiMaximize2, FiShoppingCart, FiMinus, FiPlus } from 'react-icons/fi'
import { SecurityIcon, DeliveryIcon, ReturnIcon } from '../../components/common/FigmaIcons'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import Image from '../../components/common/Image'
import Rating from '../../components/common/Rating'
import PrimaryButton from '../../components/common/PrimaryButton'
import ProductCard from '../../components/common/ProductCard'
import SectionHeading from '../../components/common/SectionHeading'
import Newsletter from '../../components/common/Newsletter'
import { ProductData } from '../../dummyData/ProductData'
import { toast } from 'react-toastify'

const variants = ['Off White', 'Space Gray', 'Jet Black', 'Cinnamon Red']

const specs = [
  ['Brand', 'NexSUS Tech Company'],
  ['Display', '17.3-inch Full HD (1920 x 1080) IPS panel, 144Hz refresh rate, 3ms response time, 100% sRGB color gamut, Adaptive-Sync technology, anti-glare'],
  ['Processor', '10th Gen Intel Core i9-10980HK (8 cores, 16 threads, 2.4GHz base clock speed, up to 5.3GHz turbo boost)'],
  ['Graphics', 'NVIDIA GeForce RTX 3080 (16GB GDDR6 VRAM)'],
  ['Memory', '32GB DDR4-3200 RAM'],
  ['Storage', '1TB PCIe NVMe M.2 SSD'],
  ['Audio', '2 x 4W speakers with Smart Amp technology'],
  ['Connection', 'Wi-Fi 6 (802.11ax), Bluetooth 5.1, Gigabit Ethernet, HDMI 2.0b, USB 3.2 Gen 2 Type-C with DisplayPort 1.4 and Power Delivery, 3 x USB 3.2 Gen 1 Type-A, 3.5mm combo'],
  ['Keyboard', 'Backlit Chiclet keyboard, N-key rollover, per-key RGB lighting, Aura Sync technology'],
  ['Battery', '4-cell 90Wh lithium-ion battery (up to 8 hours battery life)'],
  ['Dimensions', '15.7 x 11.1 x 1.0 inches (W x D x H)'],
  ['Weight', '6.28 pounds'],
]

const ProductDetailsIndex = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = ProductData.find((item) => item.id === Number(id)) || ProductData[2]

  const [variant, setVariant] = useState('Space Gray')
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('Specification')
  const [thumb, setThumb] = useState(0)

  const related = ProductData.filter((item) => item.category === product.category && item.id !== product.id)
  const relatedList = (related.length >= 5 ? related : [...related, ...ProductData.filter((i) => i.id !== product.id && !related.includes(i))]).slice(0, 5)

  const meta = [['Brand', 'NexSUS Tech Company'], ['Size', '15.7 x 11.1 x 1.0 inches (W x D x H)'], ['Weight', '6.28 pounds'], ['Delivery', 'Worldwide']]

  return (
    <div>
      <section className='py-8 md:py-12'>
        <Container>
          <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Computers & Tablets', url:'/shop'}, {label: product.category, url:'/shop'}, {label: product.title}]}/>

          <div className='mt-8 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14'>
         
            <div>
              <div className='relative'>
                <Image name={product.image} alt={product.title} className='w-full aspect-[1.35/1] object-cover rounded-[10px]'/>
                <FiMaximize2 className='absolute top-4 right-4 text-xl cursor-pointer'/>
              </div>
              <div className='flex gap-4 mt-5'>
                {[0, 1, 2].map((i) => (
                  <button key={i} onClick={() => setThumb(i)} className={`rounded-[5px] overflow-hidden cursor-pointer border-2 ${thumb === i ? 'border-brand' : 'border-transparent'}`}>
                    <Image name={product.image} alt='thumb' className='w-20 h-16 md:w-24 md:h-20 object-cover'/>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Rating rating={5} count={142}/>
              <h1 className='mt-4 font-poppins font-semibold text-2xl md:text-[32px] leading-tight pb-5 border-b border-ink/20'>{product.title}</h1>
              <div className='mt-6 flex items-end gap-4'>
                <span className='font-poppins font-semibold text-4xl md:text-5xl text-brand'>${product.price}</span>
                {product.oldPrice && <span className='line-through opacity-60 mb-1'>${product.oldPrice}</span>}
              </div>

              <div className='mt-8 flex flex-col gap-4 text-sm'>
                {meta.map(([key, value]) => (
                  <div key={key} className='grid grid-cols-[110px_1fr]'>
                    <span className='font-bold font-poppins'>{key}</span><span>{value}</span>
                  </div>
                ))}
                <div className='grid grid-cols-[110px_1fr]'>
                  <span className='font-bold font-poppins'>Variant</span>
                  <div className='flex flex-wrap gap-3'>
                    {variants.map((item) => (
                      <button key={item} onClick={() => setVariant(item)}
                        className={`border rounded-[5px] px-4 py-2.5 text-xs font-bold cursor-pointer transition-all duration-300 ${variant === item ? 'border-brand text-brand' : 'border-ink/60 hover:border-brand'}`}>{item}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center'>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs'>
              {[[DeliveryIcon, 'Free Shipping', 'Worldwide available'], [SecurityIcon, '100% Guaranteed', 'Receive product first'], [ReturnIcon, 'Return Available', 'See return policy']].map(([Icon, t, s]) => (
                <div key={t} className='flex items-center gap-3'><Icon className=' shrink-0'/><div><p className='font-bold font-poppins'>{t}</p><p>{s}</p></div></div>
              ))}
            </div>
            <div className='flex items-center gap-4 sm:gap-8 lg:justify-end'>
              <div className='flex items-center gap-5'>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className='cursor-pointer'><FiMinus/></button>
                <span className='font-poppins font-semibold text-2xl w-6 text-center'>{qty}</span>
                <button onClick={() => setQty(qty + 1)} className='w-9 h-9 rounded-full bg-soft flex items-center justify-center cursor-pointer'><FiPlus/></button>
              </div>
              <PrimaryButton label='Buy Now' url='/checkout' className='!text-base !px-8 !py-3.5'/>
              <button onClick={() => { toast.success('Added to cart!'); navigate('/cart') }} className='w-14 h-14 rounded-[10px] border border-brand text-brand flex items-center justify-center text-xl hover:bg-brand hover:text-white transition-all duration-300 cursor-pointer'><FiShoppingCart/></button>
            </div>
          </div>

      
          <div className='mt-14 flex gap-8 md:gap-10 overflow-x-auto'>
            {['Description', 'Specification', 'Return', 'Reviews'].map((item) => (
              <button key={item} onClick={() => setTab(item)}
                className={`font-poppins font-semibold text-lg pb-2 border-b-2 cursor-pointer whitespace-nowrap ${tab === item ? 'border-brand' : 'border-transparent text-ink/30'}`}>{item}</button>
            ))}
          </div>

          <div className='mt-8 pb-10 border-b border-ink/20'>
            {tab === 'Specification' ? (
              <div className='grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-5 text-sm leading-6'>
                {specs.map(([key, value]) => (
                  <div key={key} className='grid grid-cols-[110px_1fr] gap-4'>
                    <span className='font-bold font-poppins'>{key}</span><span className='text-ink/70'>{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className='text-sm leading-7 text-ink/70 max-w-3xl'>
                {tab === 'Description' && 'A powerful gaming laptop built for performance, with a fast display, powerful graphics and all-day comfort. Perfect for work, play and creativity.'}
                {tab === 'Return' && 'You can return this product within 30 days of delivery if it is unused and in its original packaging.'}
                {tab === 'Reviews' && 'Customers rate this product 5 out of 5 based on 142 reviews.'}
              </p>
            )}
          </div>

          {/* Related Products */}
          <div className='mt-12'>
            <SectionHeading title='Related Products' />
            <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 md:gap-4'>
              {relatedList.map((item) => <ProductCard key={item.id} item={item} />)}
            </div>
          </div>
        </Container>
      </section>
      <Newsletter type='cta'/>
    </div>
  )
}

export default ProductDetailsIndex
