import { AddRoad, EmojiEvents, LocationOn } from '@mui/icons-material'
import React from 'react'
import './SeventhDiv.css'
import image from '../images/3.jpg'
import { Parallax } from 'react-parallax'

function SeventhDiv() {
  return (
    <div className='seventh'>
        <Parallax className='seventh__parallax' bgImage={image.src} strength={500} bgClassName='seventh__image' contentClassName='seventh__parallaxCont'>
            <div className="seventh__cont">
                <div className="seventh__divs">
                    <span className="seventh__title">Let's Your Adventure Begin</span>
                </div>
                <div className="seventh__divs">
                    <span className="seventh__iconDiv">
                        <EmojiEvents className='seventh__icon' />
                    </span>
                    <div className="seventh__text">
                        <span className="seventh__heading">First Class Services</span>
                        <p className="seventh__p">Where luxury meets exceptional care, creating unforgettable moments and exceeding your every expectation.</p>
                    </div>
                </div>
                <div className="seventh__divs">
                    <span className="seventh__iconDiv">
                        <AddRoad className='seventh__icon'/>
                    </span>
                    <div className="seventh__text">
                        <span className="seventh__heading">24/7 road assistance</span>
                        <p className="seventh__p">Reliable support when you need it most, keeping you on the move with confidence and peace of mind.</p>
                    </div>
                </div>
                <div className="seventh__divs">
                    <span className="seventh__iconDiv">
                        <LocationOn className='seventh__icon'/>
                    </span>
                    <div className="seventh__text">
                        <span className="seventh__heading">Free Pick-Up & Drop-Off</span>
                        <p className="seventh__p">Enjoy free pickup and drop-off services, adding an extra layer of ease to your car rental experience.</p>
                    </div>
                </div>
            </div>
        </Parallax>
    </div>
  )
}

export default SeventhDiv