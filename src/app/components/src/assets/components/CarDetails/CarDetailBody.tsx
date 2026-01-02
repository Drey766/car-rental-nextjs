import { Done, Email, Facebook, Instagram, LinkedIn, Pinterest, Reddit, Twitter, X } from '@mui/icons-material'
import React, { useEffect, useState } from 'react'
import './CarDetailBody.css'
import Carousel from 'react-multi-carousel-18'
import 'react-multi-carousel-18/lib/styles.css'
import image1 from '../images/car-2.png'
import img2 from '../images/2.jpg'
import img3 from '../images/3.jpg'
import img4 from '../images/pexels-photo-170811.jpeg'
import { Button, Input } from '@mui/material'
import cars from '../../cars.json'

function CarDetailBody({carId}: {carId: number}) {
    const [isLoading, setIsLoading] = useState(true)
    const [selectedCar, setSelectedCar] = useState<any>(null)

    useEffect(() => {
        if (carId) {
        const currentCar = cars.cars.find((g) => g.id == carId);
        setSelectedCar(currentCar)
        console.log('selectedCr',selectedCar)
        console.log('currentCar',currentCar)
        console.log('carId',carId)
        setIsLoading(false);
        } else {
        setIsLoading(false);
        }
        window.scrollTo(0, 0);
    }, [carId]);

    const images = [image1, img2, img3, img4]
    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 1
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 1
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    }

    interface CustomDotProps {
        onClick?: () => void
        active?: boolean
        index?: number
        images: string[]
        }

    const CustomDot: React.FC<CustomDotProps> = ({ onClick, active, index = 0, images }) => {
    return (
      <Button
        className={active ? 'customDot active' : 'customDot'}
        onClick={onClick}
        style={{
          margin: '0 5px',
          padding: 0
        }}
      >
        <img
          src={images[index]}
          alt={`Dot ${index + 1}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Button>
    )
  }

    console.log(cars)
    
  return (
    <>
        {
            isLoading ? (
                <span>Loading.....</span>
            ) : (
                <div className='carBody'>
                    <div className="carBody__container">
                        <div className="carBody__imagesCont">
                            <Carousel responsive={responsive}
                                        showDots={true}
                                        customDot={<CustomDot images={selectedCar.images} />}
                                        infinite={true}
                                        autoPlay={true}
                                        arrows={false}
                                        autoPlaySpeed={3000}
                                        keyBoardControl={true}
                                        transitionDuration={1000}>
                                {selectedCar.images.map((image: string, index: number) => (
                                    <div key={index}>
                                        <img src={image} alt={`Car ${index + 1}`} style={{width: '100%', height: 'auto'}} />
                                    </div>
                                ))}
                            </Carousel>
                
                        </div>
                        <div className="carBody__details1">
                            <div className="carBody__details1Cont">
                                <div className="carBody__carInfo">
                                    <span className="carBody__carName">{selectedCar.name}</span>
                                    <p className="carBody__carDetails">{selectedCar.description}</p>
                                </div>
                                <div className="carBody__specifications">
                                    <span className="carBody__specificationsTitle">Specifications</span>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Body</span>
                                        <span className="carBody__span2">{selectedCar.body}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Seats</span>
                                        <span className="carBody__span2">{selectedCar.seats}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Doors</span>
                                        <span className="carBody__span2">{selectedCar.doors}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Luggage</span>
                                        <span className="carBody__span2">{selectedCar.luggage}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Fuel Type</span>
                                        <span className="carBody__span2">{selectedCar.fuelType}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Engine</span>
                                        <span className="carBody__span2">{selectedCar.engine}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Year</span>
                                        <span className="carBody__span2">{selectedCar.year}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Milage</span>
                                        <span className="carBody__span2">{selectedCar.mileage}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Transmission</span>
                                        <span className="carBody__span2">{selectedCar.transmission}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Drive</span>
                                        <span className="carBody__span2">{selectedCar.drive}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Fuel Economy</span>
                                        <span className="carBody__span2">{selectedCar.fuelEconomy}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Exterior Color</span>
                                        <span className="carBody__span2">{selectedCar.exteriorColor}</span>
                                    </div>
                                    <div className="carBody__specification">
                                        <span className="carBody__span1">Interior Color</span>
                                        <span className="carBody__span2">{selectedCar.interiorColor}</span>
                                    </div>
                                </div>
                                <div className="carbody__features">
                                    <span className="carBody__featuresTitle">Features</span>
                                    <div className="carbody__feature">
                                        <Done className='carbody__tick' />
                                        <span className="carBody__featureName">Bluetooth</span>
                                    </div>
                                    <div className="carbody__feature">
                                        <Done className='carbody__tick' />
                                        <span className="carBody__featureName">MultiMedia</span>
                                    </div>
                                    <div className="carbody__feature">
                                        <Done className='carbody__tick' />
                                        <span className="carBody__featureName">Central Lock</span>
                                    </div>
                                    <div className="carbody__feature">
                                        <Done className='carbody__tick' />
                                        <span className="carBody__featureName">Sunroof</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="carBody__details2">
                            <div className="carBody__priceCont">
                                <span className="carBody__priceName">Daily rate</span>
                                <span className="carBody__price">$265</span>
                            </div>
                            <div className="carBody__bookingCont">
                                <div className="carBody__bookingContainer">
                                    <span className="carBody__bookingTitle">Booking this car</span>
                                    <form className="carBody__bookingForm">
                                        <div className="carBody__bookingDivs">
                                            <label htmlFor="pickUp" className="carBody__label">Pick Up Location</label>
                                            <Input type="text" name="pickUp" id="pickUp" placeholder='Enter your pickup location' className="carbody__bookingInput" />
                                        </div>
                                        <div className="carBody__bookingDivs">
                                            <label htmlFor="dropOff" className="carBody__label">Drop Off Location</label>
                                            <Input type="text" name="dropOff" id="dropOff" placeholder='Enter your dropoff location' className="carbody__bookingInput" />
                                        </div>
                                        <div className="carBody__bookingDivs">
                                            <label htmlFor="pickupTime" className="carBody__label">Pick Up Date & Time</label>
                                            <Input type='date' inputProps={{style: { WebkitAppearance: 'none', color: 'green,'}, className: 'custom-date-input'}} name="pickupTime" id="pickupTime" className="carbody__bookingCalendar" />
                                        </div>
                                        <div className="carBody__bookingDivs">
                                            <label htmlFor="dropoffTime" className="carBody__label">Drop Off Date & Time</label>
                                            <Input type='date' inputProps={{style: { WebkitAppearance: 'none', color: 'green,'}, className: 'custom-date-input'}} name="dropoffTime" id="dropoffTime" className="carbody__bookingCalendar" />
                                        </div>
                                        <Button type='submit' className='carBody__bookingButton'>Book now</Button>
                                    </form>
                                </div>
                            </div>
                            <div className="carBody__shareContainer">
                                <div className="carBody__shareCont">
                                    <span className="carBody__shareTitle">Share</span>
                                    <div className="careBody__shareIcons">
                                        <span className="careBody__shareIcon twitter">
                                            <Twitter className='careBody__shareIconPic' />
                                        </span>
                                        <span className="careBody__shareIcon facebook">
                                            <Facebook />
                                        </span>
                                        <span className="careBody__shareIcon reddit">
                                            <Reddit />
                                        </span>
                                        <span className="careBody__shareIcon linkedIn">
                                            <LinkedIn />
                                        </span>
                                        <span className="careBody__shareIcon pinterest">
                                            <Pinterest />
                                        </span>
                                        <span className="careBody__shareIcon instagram">
                                            <Instagram />
                                        </span>
                                        <span className="careBody__shareIcon x">
                                            <X />
                                        </span>
                                        <span className="careBody__shareIcon email">
                                            <Email />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    </>
  )
}

export default CarDetailBody