import React from 'react'
import { Parallax } from 'react-parallax'
import backImg from '../images/IMG_3496bfree.jpg'
import './Third.css'
import { Controller, Scene } from '@farmako/react-scrollmagic'



function ThirdDiv() {
  return (
    <div className='third'>
        <Parallax className='third__parallax' bgImage={backImg.src} bgClassName='third__backImg' contentClassName='third__cont' strength={500}>
            <Controller>
                <div className="third__cont">
                    <div className="third__container">
                        <div className="third__divs">
                            <Scene classToggle='fadeIn' triggerHook={0.9} reverse={false}>
                                <h3 className="third__div1">We offer customers a wide range of commercial cars and luxury cars for any occasion.</h3>
                            </Scene>
                            <Scene classToggle='fadeIn' triggerHook={0.9} reverse={false}>
                                <div className="third__div2">At our car rental agency, we believe that everyone deserves to experience the pleasure of driving a reliable and comfortable vehicle, regardless of their budget. We have curated a diverse fleet of well-maintained cars, ranging from sleek sedans to spacious SUVs, all at competitive prices. With our streamlined rental process, you can quickly and conveniently reserve your desired vehicle. Whether you need transportation for a business trip, family vacation, or simply want to enjoy a weekend getaway, we have flexible rental options to accommodate your schedule.
                                </div>
                            </Scene>
                        </div>
                        <Scene classToggle='fadeIn' triggerHook={0.9} reverse={false}>
                            <div className="third__divsCont">
                                <div className="third__divs2">
                                    <span className="third__span1">15425</span>
                                    <span className="third__span2">Completed Orders</span>
                                </div>
                                <div className="third__divs2">
                                    <span className="third__span1">8745</span>
                                    <span className="third__span2">Happy Customers</span>
                                </div>
                                <div className="third__divs2">
                                    <span className="third__span1">235</span>
                                    <span className="third__span2">Vehicles Fleet</span>
                                    </div>
                                <div className="third__divs2">
                                    <span className="third__span1">15</span>
                                    <span className="third__span2">Years Experience</span>
                                </div>
                            </div>
                        </Scene>
                    </div>
                </div>
            </Controller>
            
            
        </Parallax>
        
    </div>
  )
}

export default ThirdDiv