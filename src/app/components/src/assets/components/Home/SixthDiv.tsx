import React from 'react'
import NewsCard from './NewsCard'
import image1 from '../images/pic-blog-1.jpg'
import image2 from '../images/pic-blog-6.jpg'
import image3 from '../images/pic-blog-4.jpg'
import './SixthDiv.css'

function SixthDiv() {
  return (
    <div className='sixth'>
        <div className="sixth__cont">
            <div className="sixth__text">
                <h6 className="sixth__title">Latest News</h6>
                <p className="sixth__p">Breaking news, fresh perspectives, and in-depth coverage - stay ahead with our latest news, insights, and analysis.</p>
            </div>
            <div className="sixth__news">
                <NewsCard img={image1} date='17' month='MAR' title='Enjoy Best Travel Experience' text='Traveling is an enriching experience that allows us to explore new destinations, immerse ourselves in different cultures, and create lifelong memories.' />
                <NewsCard img={image2} date='19' month='MAR' title='Holiday Tips For Backpacker' text="For adventure seekers and budget-conscious travelers, backpacking offers a thrilling and immersive way to explore the world. Whether you're embarking.." />
                <NewsCard img={image3} date='22' month='MAR' title='The Future of Car Rent' text='As technology continues to advance at a rapid pace, the car rental industry is poised for a transformative shift. The future of car rental promises..' />
            </div>
        </div>
    </div>
  )
}

export default SixthDiv