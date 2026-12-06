import React from 'react'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import AuthForm from '../../components/common/AuthForm'

const Registration = () => {
  return (
    <section className='py-8 md:py-12'>
      <Container>
        <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Register'}]}/>
        <div className='max-w-[594px] mx-auto mt-8 mb-10'>
          <h1 className='text-center font-poppins font-bold text-4xl md:text-5xl mb-10'>Register</h1>
          <AuthForm mode='register'/>
        </div>
      </Container>
    </section>
  )
}

export default Registration
