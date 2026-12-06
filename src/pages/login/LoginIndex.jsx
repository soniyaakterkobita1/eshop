import React from 'react'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import AuthForm from '../../components/common/AuthForm'

const LoginIndex = () => {
  return (
    <section className='py-8 md:py-12'>
      <Container>
        <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Login'}]}/>
        <div className='max-w-[594px] mx-auto mt-8 mb-10'>
          <h1 className='text-center font-poppins font-bold text-4xl md:text-5xl mb-10'>Login</h1>
          <AuthForm mode='login'/>
        </div>
      </Container>
    </section>
  )
}

export default LoginIndex
