import React from 'react'
import carsData from '../../cars.json'
import Card from '../Home/Card'
import './CarList.css'

function CarsList() {
  return (
    <div className='carsList'>
        <div className="carsList__cont">
            {
                carsData.cars.map((car) => (
                    <div className="carList__card">
                        <div className="carlist__cordCont">
                            <Card key={car.id} id={car.id} name={car.name} image={car.images[0]} seats={car.seats} body={car.body} doors={car.doors} luggage={car.luggage} />
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default CarsList