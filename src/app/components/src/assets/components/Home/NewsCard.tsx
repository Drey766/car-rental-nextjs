import { Button } from '@mui/material'
import React from 'react'
import './NewsCard.css'
import Image, { StaticImageData } from 'next/image'

interface NewsCardProps {
  img: string | StaticImageData
  date: string
  month: string
  title: string
  text: string
}

function NewsCard({img,date,month,title,text}: NewsCardProps) {
  return (
    <div className='news'>
        <Image src={img} className='news__image' alt="image" />
        <div className="news__dateCont">
            <div className="news__date">{date}</div>
            <div className="news__month">{month}</div>
        </div>
        <div className="news__cont">
            <div className="news__container">
                <div className="news__container2">
                  <span className="news__title">{title}</span>
                  <p className="news__p">{text}</p>
                  <Button className='news__button'>Read More</Button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default NewsCard