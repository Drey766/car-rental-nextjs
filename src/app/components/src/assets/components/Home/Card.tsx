'use client'

import { AirlineSeatReclineExtra, CarRental, DirectionsCar, DoorBack, Favorite, Person } from '@mui/icons-material'
import { Button } from '@mui/material'
import React from 'react'
import Link  from 'next/link'
import './Card.css'

interface CardProps {
    name: string,
    id: number,
    image: string,
    seats: number,
    body: string,
    doors: number,
    luggage: number,
}

function Card({name, id, image, seats, body, doors, luggage }: CardProps) {
  return (
    <div className='card'>
        <div className="card__cont">
            <div className="card__imgCont">
                <img src={image} alt="" className="card__img" />
            </div>
            <div className="card__text">
                <div className="card__textCont1">
                    <div className="card__nameLikes">
                        <span className="card__name">{name}</span>
                        <span className="card__likes"><Favorite /> 36</span>
                    </div>
                    <div className="card__info">
                        <div className="card__infos">
                            <span className='card__icons'><Person /> </span>
                            <span className='card__iconsInfo'>{seats}</span>
                        </div>
                        <div className="card__infos">
                            <span className='card__icons'><AirlineSeatReclineExtra /> </span>
                            <span className='card__iconsInfo'>{luggage}</span>
                        </div>
                        <div className="card__infos">
                            <span className='card__icons'><DoorBack /> </span>
                            <span className='card__iconsInfo'>{doors}</span>
                        </div>
                        <div className="card__infos">
                            <span className='card__icons'><DirectionsCar /> </span>
                            <span className='card__iconsInfo'>{body}</span>
                        </div>
                    </div>
                </div>
                <div className="card__textCont2">
                    <div className="card__rateCont">
                        <div className="card__rateText">Daily rate from</div>
                        <div className="card__rate">$235</div>
                    </div>
                    <Link href={`/cardetails/${id}`} className='card__Link' >
                        <Button className='card__button'>Rent Now</Button>
                    </Link>
                    
                    
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card