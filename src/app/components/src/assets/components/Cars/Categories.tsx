import React from 'react'
import CheckBox from './CheckBox'
import { Slider } from '@mui/material'
import './Categories.css'

function Categories() {
  return (
    <div className='categories'>
        <div className="categories__container">
            <div className="categories__conts">
                <div className="categories__innerCont">
                    <span className="categories__title">Vehicle Type</span>
                    <div className="categories__checkboxCont">
                        <CheckBox text='Car' />
                        <CheckBox text='Van' />
                        <CheckBox text='MiniBus' />
                        <CheckBox text='Prestige' />
                    </div>
                </div>
            </div>
            <div className="categories__conts">
                <div className="categories__innerCont">
                    <span className="categories__title">Car Body Type</span>
                    <div className="categories__checkboxCont">
                        <CheckBox text='Convertible' />
                        <CheckBox text='Coupe' />
                        <CheckBox text='Exotic Cars' />
                        <CheckBox text='Hatchback' />
                        <CheckBox text='Minivan' />
                        <CheckBox text='Truck' />
                        <CheckBox text='Sedan' />
                        <CheckBox text='Sports Car' />
                        <CheckBox text='Station Wagon' />
                        <CheckBox text='SUV' />
                    </div>
                </div>
            </div>
            <div className="categories__conts">
                <div className="categories__innerCont">
                    <span className="categories__title">Car Seats</span>
                    <div className="categories__checkboxCont">
                        <CheckBox text='2 Seats' />
                        <CheckBox text='4 Seats' />
                        <CheckBox text='6 Seats' />
                        <CheckBox text='6+ Seats' />
                    </div>
                </div>
            </div>
            <div className="categories__conts">
                <div className="categories__innerCont">
                    <span className="categories__title">Car Engine Capacity</span>
                    <div className="categories__checkboxCont">
                        <CheckBox text='1000 - 2000' />
                        <CheckBox text='2000 - 3000' />
                        <CheckBox text='3000 - 4000' />
                        <CheckBox text='4000 - 5000' />
                        <CheckBox text='5000 - 6000' />
                        <CheckBox text='6000+' />
                    </div>
                </div>
            </div>
            <div className="categories__conts">
                <div className="categories__innerCont">
                    <span className="categories__title">Price</span>
                    <div className="categories__sliderCont">
                        <div className="categories__sliderText">
                            <div className="categories__minMaxCont">
                                <span className="categories__minMax">Min</span>
                                <span className="categories__minMaxInputCont">
                                    <input type="number" name="min" id="minNumber" className='categories__minMaxInput' value={0} />
                                </span>
                            </div>
                            <div className="categories__minMaxCont">
                                <span className="categories__minMax">Max</span>
                                <span className="categories__minMaxInputCont">
                                    <input type="number" className='categories__minMaxInput' name="max" id="maxNumber" />
                                </span>
                            </div>
                        </div>
                        <div className="categories__slider">
                            <Slider className='categories__sliderIcon' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Categories