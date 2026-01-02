import React from 'react'
import FirstParallax from '../components/CarDetails/FirstParallax'
import CarDetailBody from '../components/CarDetails/CarDetailBody'
import Footer from '../components/Home/Footer'
import Copyright from '../components/Home/Copyright'
import Header from './Header'

function CarDetails() {
  return (
    <div className='carParallax'>
      <Header />
      <FirstParallax text='Vehicle Details' />
      <CarDetailBody />
      <Footer />
      <Copyright />
    </div>
  )
}

export default CarDetails