import { Call, DockOutlined, Email, Facebook, LinkedIn, LocationCitySharp, Pinterest, Twitter, Wifi } from '@mui/icons-material'
import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <div className='footer'>
        <div className="footer__cont">
            <div className="footer__divs">
                <span className="footer__header">About Rentaly</span>
                <p className="footer__p">Where quality meets affordability. We understand the importance of a smooth and enjoyable journey without the burden of excessive costs. That's why we have meticulously crafted our offerings to provide you with top-notch vehicles at minimum expense.</p>
            </div>
            <div className="footer__divs">
                <span className="footer__header">Contact Info</span>
                <ul className="footer__ul">
                    <li className="footer__li">
                        <span className="footerLiIcon"><LocationCitySharp /> </span>
                        <span className="footerLiText">08 W 25 465 12, New York City, USA</span>
                    </li>
                    <li className="footer__li">
                        <span className="footerLiIcon"><Call /> </span>
                        <span className="footerLiText">+254719197676</span>
                    </li>
                    <li className="footer__li">
                        <span className="footerLiIcon"><Email /> </span>
                        <span className="footerLiText">andrewkimani766@gmail.com</span>
                    </li>
                    <li className="footer__li">
                        <span className="footerLiIcon"><DockOutlined /> </span>
                        <span className="footerLiText">DOwnload Brochure</span>
                    </li>
                </ul>
            </div>
            <div className="footer__divs">
                <span className="footer__header">Quick Links</span>
                <ul className="footer__ul">
                    <li className="footer__li">About</li>
                    <li className="footer__li">Blog</li>
                    <li className="footer__li">Careers</li>
                    <li className="footer__li">News</li>
                </ul>
            </div>
            <div className="footer__divs">
                <span className="footer__header">Social Network</span>
                <div className="footer__iconsContainer">
                    <span className="footer__iconsCont"><Twitter /></span>
                    <span className="footer__iconsCont"><Facebook /></span>
                    <span className="footer__iconsCont"><LinkedIn /></span>
                    <span className="footer__iconsCont"><Pinterest /></span>
                    <span className="footer__iconsCont"><Wifi /></span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer