import React, { useState, useRef, useEffect } from 'react'
import img1 from '../images/pexels-photo-170811.jpeg'
import img2 from '../images/pexels-photo-305070.jpeg'
import img3 from '../images/pexels-photo-627678.jpeg'
import './FirstDiv.css'
import CarouselItem from './CarouselItem'
import { Button } from '@mui/material'
import { ArrowBack, ArrowForward } from '@mui/icons-material'

function FirstDiv() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const buttonRef = useRef<HTMLSpanElement>(null);
  
  const texts = [
    {id: 'premium-cars', title: 'Premium Cars', desc: 'Discover the world in unparalleled comfort and luxury', img: img1},
    {id: 'first-class', title: 'First Class', desc: 'Creating unforgettable moments and exceeding your every expectation.', img: img2},
    {id: 'safe-drivers', title: 'Safe Drivers', desc: 'Our experienced drivers are ready to accompany your journey.', img: img3}
  ]

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + texts.length) % texts.length);
  };

  const handleDotClick = (index: any) => {
    setCurrentIndex(index);
  }

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (buttonRef.current) {
        buttonRef.current.click();
      }
    }, 6000);
    return () => clearInterval(intervalId);
  }, [currentIndex]);

  const currentItem = texts[currentIndex];

  return (
    <div className='firstDiv'>
      <CarouselItem 
        key={currentItem.id}
        id={currentItem.id}
        image={currentItem.img} 
        title={currentItem.title} 
        desc={currentItem.desc} 
      />
      <span className='firstDiv__prevButton' onClick={handlePrev}><ArrowBack /></span>
      <span className='firstDiv__nextButton' onClick={handleNext} ref={buttonRef}><ArrowForward /></span>
      <div className="firstDiv__dots">
        {texts.map((_, index) => (
          <span 
            key={index}
            onClick={() => handleDotClick(index)} 
            className={`firstDiv__dot ${currentIndex === index ? 'active' : ''}`}
          ></span>
        ))}
      </div>
    </div>
  )
}

export default FirstDiv