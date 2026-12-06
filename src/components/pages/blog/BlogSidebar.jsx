import React from 'react'
import { IoSearch } from 'react-icons/io5'
import Image from '../../common/Image'
import { BlogCategories, BlogTags, RecentPosts } from '../../../dummyData/BlogData'

const BlogSidebar = () => {
  return (
    <aside className='flex flex-col gap-6'>
      <div className='bg-brand text-white rounded-[15px] p-6'>
        <h4 className='font-poppins font-semibold text-lg mb-5'>Blog Search</h4>
        <div className='relative'>
          <input type='text' placeholder='Search Article ...' className='w-full bg-white text-ink rounded-[5px] px-4 py-3.5 text-xs outline-none'/>
          <IoSearch className='absolute right-4 top-1/2 -translate-y-1/2 text-ink'/>
        </div>
      </div>

      <div className='bg-ink text-white rounded-[15px] p-6'>
        <h4 className='font-poppins font-semibold text-lg mb-4'>Categories</h4>
        {BlogCategories.map((item) => (
          <p key={item} className='text-xs py-3.5 border-b last:border-b-0 border-white/30 cursor-pointer hover:text-brand'>{item}</p>
        ))}
      </div>

      <div className='bg-soft rounded-[15px] p-6'>
        <h4 className='font-poppins font-semibold text-lg mb-5'>Tags</h4>
        <div className='flex flex-wrap gap-2'>
          {BlogTags.map((item) => (
            <span key={item} className='bg-white border border-line rounded-[3px] px-3 py-2 text-[10px] cursor-pointer hover:bg-brand hover:text-white'>{item}</span>
          ))}
        </div>
      </div>

      <div>
        <h4 className='inline-block font-poppins font-semibold text-lg pb-1 border-b-2 border-brand mb-5'>Recent Posts</h4>
        <div className='flex flex-col gap-4'>
          {RecentPosts.map((item) => (
            <div key={item.id}>
              <Image name={item.image} alt={item.title} className='w-full aspect-[2/1] object-cover rounded-[5px]'/>
              <p className='mt-4 font-poppins font-semibold text-sm'>{item.title}</p>
              <p className='mt-1 text-xs'>{item.date}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default BlogSidebar
