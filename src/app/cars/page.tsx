'use client'

import React from 'react'
import FirstParallax from '@/app/components/src/assets/components/CarDetails/FirstParallax'
import Categories from '@/app/components/src/assets/components/Cars/Categories'
import CarsList from '@/app/components/src/assets/components/Cars/CarsList'
import "./cars.css"
import Footer from '@/app/components/src/assets/components/Home/Footer'
import Copyright from '@/app/components/src/assets/components/Home/Copyright'

function Cars() {
  return (
    <div className='cars'>
        <FirstParallax text='Cars' />
        <div className="cars__mainContainer">
          <div className="cars__cont">
            <Categories />
            <CarsList />
          </div>
        </div>
        <Footer />
        <Copyright />
    </div>
  )
}

export default Cars