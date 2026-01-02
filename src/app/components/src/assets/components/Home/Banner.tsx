import React from 'react'
import Marquee from 'react-fast-marquee'
import './Banner.css'

function Banner() {
  return (
    <div className='banner'>
        <Marquee className='banner__cont' play={true} speed={120}>
          <span className="banner__span">Toyota</span>
          <span className="banner__dash"></span>
          <span className="banner__span">Sedan</span>
          <span className="banner__dash"></span>
          <span className="banner__span">Luxury</span>
          <span className="banner__dash"></span>
          <span className="banner__span">Truck</span>
          <span className="banner__dash"></span>
          <span className="banner__span">Vans</span>
          <span className="banner__dash"></span>
          <span className="banner__span">Tractors</span>
          <span className="banner__dash"></span>
        </Marquee>
    </div>
  )
}

export default Banner