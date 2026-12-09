import React from 'react'
import Container from '../../common/Container'
import ShopBreadCrumb from '../../common/ShopBreadCrumb'
import PrimaryButton from '../../common/PrimaryButton'

const PolicyLayout = ({title, intro, sections}) => {
  return (
    <section className='py-8 md:py-12'>
      <Container>
        <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label: title}]}/>

        <h1 className='mt-8 font-poppins font-bold text-4xl md:text-5xl'>{title}</h1>
        <p className='mt-3 text-xs text-ink/60'>Last updated: 9 December 2026</p>
        <p className='mt-6 max-w-3xl text-sm md:text-base leading-7'>{intro}</p>

        <div className='mt-10 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-14 items-start'>
          <aside className='hidden lg:block bg-soft rounded-[15px] p-6 sticky top-6'>
            <h4 className='font-poppins font-semibold text-lg mb-4'>On this page</h4>
            {sections.map((item, index) => (
              <a key={item.title} href={`#section-${index + 1}`} className='block py-2 text-sm border-b last:border-b-0 border-ink/15'>
                {index + 1}. {item.title}
              </a>
            ))}
          </aside>

          <div className='flex flex-col gap-8'>
            {sections.map((item, index) => (
              <div key={item.title} id={`section-${index + 1}`} className='flex gap-5 scroll-mt-6'>
                <span className='w-9 h-9 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center shrink-0'>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className='font-poppins font-semibold text-lg'>{item.title}</h3>
                  <p className='mt-2 text-sm leading-7 text-ink/80'>{item.text}</p>
                </div>
              </div>
            ))}

            <div className='bg-soft rounded-[15px] p-6 md:p-8 mt-4'>
              <h3 className='font-poppins font-semibold text-xl'>Have any questions?</h3>
              <p className='mt-2 text-sm leading-6'>If you need help understanding this page, please contact us.</p>
              <PrimaryButton label='Contact Us' url='/contacts' className='mt-5 !text-base !px-8 !py-3'/>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default PolicyLayout