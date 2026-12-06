import React, { useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { FiUser, FiClock, FiMessageSquare, FiThumbsUp, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa'
import { toast } from 'react-toastify'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import Image from '../../components/common/Image'
import Rating from '../../components/common/Rating'
import BlogSidebar from '../../components/pages/blog/BlogSidebar'
import SectionHeading from '../../components/common/SectionHeading'
import { BlogPosts, BlogTopics, BlogComments } from '../../dummyData/BlogData'

const allTags = ['Technology', 'Trends', 'Innovation', 'Tips', 'Artificial Intelligence', 'Virtual Reality', 'Augmented Reality', 'Internet of Things', 'Edge Computing', 'Blockchain', 'Quantum Computing', 'Emerging Technologies']

const field = "w-full border border-line rounded-[10px] px-5 py-4 text-sm bg-white outline-none focus:border-brand"

const BlogDetailsIndex = () => {
  const { id } = useParams()
  const index = Math.max(0, BlogPosts.findIndex((item) => item.id === Number(id)))
  const prev = BlogPosts[(index - 1 + BlogPosts.length) % BlogPosts.length]
  const next = BlogPosts[(index + 1) % BlogPosts.length]
  const related = BlogPosts.filter((item) => item.id !== BlogPosts[index].id).slice(4, 7)

  const [showAll, setShowAll] = useState(false)
  const [form, setForm] = useState({ review: '', name: '', email: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.review.trim() || !form.name.trim() || !form.email.trim()) {
      toast.error('Please fill in all required fields')
      return
    }
    toast.success('Comment submitted!')
    setForm({ review: '', name: '', email: '' })
  }

  return (
    <section className='py-8 md:py-12'>
      <Container>
        <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Blog', url:'/blog'}, {label:'The Latest Tech Trends You Need to Know About'}]}/>

        <div className='mt-8 grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-8 lg:gap-14 items-start'>
          <div className='order-2 lg:order-1'><BlogSidebar/></div>

          <article className='order-1 lg:order-2 min-w-0'>
            <h1 className='font-poppins font-semibold text-3xl md:text-[40px] leading-tight'>The Latest Tech Trends You Need to Know About</h1>
            <div className='mt-5 flex flex-wrap items-center gap-5 text-xs'>
              <span className='flex items-center gap-2'><FiUser/> Sarah Jones</span>
              <span className='flex items-center gap-2'><FiClock/> 12 April 2023</span>
              <span className='flex items-center gap-2'><FiMessageSquare/> 600 comments</span>
            </div>

            <Image name='blog-detail' alt='blog' className='mt-8 w-full aspect-[1.7/1] object-cover rounded-[10px]'/>

            <p className='mt-8 text-sm leading-7'>Technology is constantly evolving, and keeping up with the latest trends can be a daunting task. From new gadgets and devices to emerging technologies and industry shifts, it can be challenging to stay up to date with the latest developments. In this article, we'll explore some of the latest tech trends that you need to know about.</p>

            <div className='mt-8 flex flex-col gap-6'>
              {BlogTopics.map((item, i) => (
                <div key={item.title} className='flex gap-5'>
                  <span className='w-9 h-9 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center shrink-0'>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4 className='font-poppins font-semibold text-sm'>{item.title}</h4>
                    <p className='mt-2 text-sm leading-7'>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className='mt-8 text-sm leading-7'>In conclusion, staying up to date with the latest tech trends is essential for anyone who wants to stay ahead of the curve. From 5G connectivity and AI to VR and AR, these technologies and innovations, you can prepare yourself for the future and stay ahead of the competition.</p>

            <div className='mt-8 bg-soft rounded-[10px] p-5 flex flex-wrap gap-3'>
              {allTags.map((item) => <span key={item} className='bg-white border border-line rounded-[3px] px-3 py-2 text-[10px] cursor-pointer hover:bg-brand hover:text-white'>{item}</span>)}
            </div>

            <div className='mt-8 pb-8 border-b border-ink/20 flex flex-wrap items-center justify-between gap-4 text-sm font-bold'>
              <NavLink to={`/blog/${prev.id}`} className='flex items-center gap-3 hover:text-brand'><FiArrowLeft/> Prev Post</NavLink>
              <div className='flex items-center gap-5'><FaFacebookF/><FaTwitter/><FaInstagram/></div>
              <NavLink to={`/blog/${next.id}`} className='flex items-center gap-3 hover:text-brand'>Next Post <FiArrowRight/></NavLink>
            </div>

            {/* কমেন্ট */}
            <h3 className='mt-10 font-poppins font-semibold text-2xl'>Comments</h3>
            <div className='mt-6 flex flex-col gap-7'>
              {(showAll ? [...BlogComments, ...BlogComments] : BlogComments).map((item, i) => (
                <div key={i} className='flex gap-4'>
                  <span className='w-9 h-9 rounded-full bg-ph shrink-0'></span>
                  <div>
                    <p className='font-poppins font-semibold text-sm'>{item.name}</p>
                    <div className='flex items-center gap-3 mt-1 text-[10px]'>
                      <Rating rating={5}/> <span>{item.time}</span> <FiThumbsUp className='text-brand'/> <FiMessageSquare className='text-brand'/>
                    </div>
                    <p className='mt-2 text-xs leading-6'>"{item.text}"</p>
                  </div>
                </div>
              ))}
            </div>
            {!showAll && (
              <div className='flex justify-center mt-8'>
                <button onClick={() => setShowAll(true)} className='border border-brand text-brand text-sm font-bold px-8 py-3 rounded-[10px] hover:bg-brand hover:text-white transition-all duration-300 cursor-pointer'>Load More Comments</button>
              </div>
            )}

            {/* কমেন্ট ফর্ম */}
            <form onSubmit={handleSubmit} className='mt-10 bg-soft rounded-[15px] p-6 md:p-10'>
              <h3 className='font-poppins font-semibold text-2xl'>Leave A Comment</h3>
              <p className='mt-2 text-xs'>Your email will not be shown to the public. Required fields are marked *</p>
              <label className='block font-poppins font-semibold text-sm mt-6 mb-2'>Your Review <span className='text-brand'>*</span></label>
              <textarea rows='5' value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} placeholder='Enter your review message ...' className={`${field} resize-none`}></textarea>
              <div className='mt-5 grid grid-cols-1 md:grid-cols-2 gap-5'>
                <div><label className='block font-poppins font-semibold text-sm mb-2'>Name <span className='text-brand'>*</span></label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder='Amelia Watson' className={field}/></div>
                <div><label className='block font-poppins font-semibold text-sm mb-2'>Email <span className='text-brand'>*</span></label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder='amelia.watson@eshop.com' className={field}/></div>
              </div>
              <button type='submit' className='mt-6 bg-brand text-white font-bold text-sm px-8 py-3.5 rounded-[10px] border border-brand hover:bg-transparent hover:text-brand transition-all duration-300 cursor-pointer'>Submit</button>
            </form>
          </article>
        </div>

        {/* Related Articles */}
        <div className='mt-16'>
          <SectionHeading title='Related Articles' url='/blog' />
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {related.map((item) => (
              <NavLink key={item.id} to={`/blog/${item.id}`} className='group block border border-transparent hover:border-line rounded-[10px] p-4 transition-all duration-300'>
                <Image name={item.image} alt={item.title} className='w-full aspect-[1.5/1] object-cover'/>
                <h3 className='mt-5 font-poppins font-semibold text-base leading-6 group-hover:text-brand'>{item.title}</h3>
                <div className='mt-4 flex items-center justify-between text-[11px]'>
                  <span className='bg-brand text-white font-bold px-3 py-1 rounded-[5px]'>{item.tag}</span>
                  <span className='flex items-center gap-2'><span className='w-2 h-2 rounded-full bg-ink'></span>{item.date}</span>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default BlogDetailsIndex
