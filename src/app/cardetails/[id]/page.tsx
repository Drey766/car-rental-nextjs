'use client'

import React from 'react'
import FirstParallax from '@/app/components/src/assets/components/CarDetails/FirstParallax'
import CarDetailBody from '@/app/components/src/assets/components/CarDetails/CarDetailBody'
import Footer from '@/app/components/src/assets/components/Home/Footer'
import Copyright from '@/app/components/src/assets/components/Home/Copyright'

function CarDetails({ params }: { params: Promise<{ id: number }> }) {
  const resolvedParams = React.use(params) as { id: number };
  const carid = resolvedParams.id;

    console.log('productid',carid)

  return (
    <div className='carParallax'>
      <FirstParallax text='Vehicle Details' />
      <CarDetailBody carId={carid} />
      <Footer />
      <Copyright />
    </div>
  )
}

export default CarDetails