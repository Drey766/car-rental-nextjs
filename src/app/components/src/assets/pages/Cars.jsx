import React from 'react'
import Header from './Header'
import FirstParallax from '../components/CarDetails/FirstParallax'
import Categories from '../components/Cars/Categories'
import CarsList from '../components/Cars/CarsList'
import './Cars.css'
import Footer from '../components/Home/Footer'
import Copyright from '../components/Home/Copyright'

function Cars() {
  return (
    <div className='cars'>
        <Header />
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