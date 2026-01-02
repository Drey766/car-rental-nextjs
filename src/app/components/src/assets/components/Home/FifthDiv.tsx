import React from 'react'
import CommentCard from './CommentCard'
import image1 from '../images/1.jpg'
import image2 from '../images/2_2.jpg'
import image3 from '../images/3_2.jpg'
import Spacer from './Spacer'
import './FifthDiv.css'

function FifthDiv() {
  return (
    <div className='fifth'>
        <div className="fifth__cont">
            <div className="fifth__divs">
                <CommentCard title='Excellent Service! Car Rent Service' name='Stepanie Hutchkiss' image={image1} text='I have been using Rentaly for my Car Rental needs for over 5 years now. I have never had any problems with their service. Their customer support is always responsive and helpful. I would recommend Rentaly to anyone looking for a reliable Car Rental provider.' />
            </div>
            <div className="fifth__divs">
                <Spacer/>
                <CommentCard title='Excellent Service! Car Rent Service' name='Brian Griffin' image={image2} text='We have been using Rentaly for our trips needs for several years now and have always been happy with their service. Their customer support is Excellent Service! and they are always available to help with any issues we have. Their prices are also very competitive.' />
            </div>
            <div className="fifth__divs">
                <Spacer />
                <Spacer/>
                <CommentCard title='Excellent Service! Car Rent Service' name='Jayden Keyton' image={image3} text='Endorsed by industry experts, Rentaly is the Car Rental solution you can trust. With years of experience in the field, we provide fast, reliable and secure Car Rental services.' />
            </div>
        </div>
    </div>
  )
}

export default FifthDiv