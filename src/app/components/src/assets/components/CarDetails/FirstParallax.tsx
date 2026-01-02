import React from 'react'
import { Parallax } from 'react-parallax'
import fleetImg from '../images/2.jpg'
import './FirstParallax.css'

interface FirstParallaxProps {
  text: string;
}

function FirstParallax({text}: FirstParallaxProps) {
  return (
    <div className='carFirst'>
        <Parallax className='carFirst__parallax' bgClassName='carFirst__parallaxImg' bgImage={fleetImg.src} strength={600}>
            <span className="carFirst__text">{text}</span>
        </Parallax>
    </div>
  )
}

export default FirstParallax