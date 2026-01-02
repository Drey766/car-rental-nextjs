import React, { useEffect, useState } from 'react'
import Carousel from 'react-multi-carousel-18'
import 'react-multi-carousel-18/lib/styles.css'
import Card from './Card'
import './SecondDiv.css'
import cars from '../../cars.json'

function SecondDiv() {
    const [isLoading, setIsloading] = useState(true)
    const [carlist, setCarList] = useState(cars)
    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    }

    useEffect(() => {
        setCarList(cars);
        setIsloading(false)
    }, [])

    return (
        <div className='secondDiv'>
            <div className="secondDiv__cont">
                <div className="secondDiv__textCont">
                    <h2 className="secondDiv__title">Our Vehicle Fleet</h2>
                    <span className="secondDiv__text">Driving your dreams to reality with an exquisite fleet of versatile vehicles for unforgettable journeys.</span>
                </div>
                <div className="secondDiv__carousel">
                    {
                        isLoading ? (
                            <div>Loading....</div>
                        ) : (
                            <Carousel responsive={responsive}>
                                {carlist.cars.map((car) => (
                                    <div className="secondDiv__carouselConts" key={car.name}>
                                        <Card key={car.name} name={car.name} id={car.id} image={car.images[0]} seats={car.seats} body={car.body} doors={car.doors} luggage={car.luggage} />
                                    </div>
                                ))}
                            </Carousel>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default SecondDiv