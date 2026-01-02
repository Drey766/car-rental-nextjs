'use client'

import React from 'react'
import FirstDiv from '../components/Home/FirstDiv'
import './Home.css'
import SecondDiv from '../components/Home/SecondDiv'
import ThirdDiv from '../components/Home/ThirdDiv'
import FourthDiv from '../components/Home/FourthDiv'
import FifthDiv from '../components/Home/FifthDiv'
import SixthDiv from '../components/Home/SixthDiv'
import SeventhDiv from '../components/Home/SeventhDiv'
import EighthDiv from '../components/Home/EighthDiv'
import Banner from '../components/Home/Banner'
import Header from './Header'
import Footer from '../components/Home/Footer'
import Copyright from '../components/Home/Copyright'

function Home1() {
  return (
    <div className='home'>
      <Header />
      <FirstDiv />
      <SecondDiv />
      <ThirdDiv />
      <FourthDiv />
      <FifthDiv />
      <SixthDiv />
      <SeventhDiv />
      <EighthDiv />
      <Banner />
      <Footer />
      <Copyright />
    </div>
  )
}

export default Home1