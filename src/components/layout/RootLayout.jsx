import React from 'react'
import Navber from './Navber'
import Footer from './Footer'
import { Outlet, ScrollRestoration } from 'react-router-dom'

const RootLayout = () => {
  return (
    <>
      <Navber/>
      <Outlet/>
      <Footer/>
      <ScrollRestoration />
    </>
  )
}

export default RootLayout