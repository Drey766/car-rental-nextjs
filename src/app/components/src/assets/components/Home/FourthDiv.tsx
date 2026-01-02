import { AddRoad, LocationCity, Tag, TypeSpecimen } from '@mui/icons-material'
import React from 'react'
import image from '../images/car-2.png'
import './FourthDiv.css'
import { Controller, Scene } from '@farmako/react-scrollmagic'
import Image from 'next/image'

function FourthDiv() {
  return (
    <div className='fourth'>
      <Controller>
        <div className="fourth__cont">
          <div className="fourth__div1">
            <h4 className="fourth__title">Our Features</h4>
            <p className="fourth__p">Discover a world of convenience, safety, and customization, paving the way for unforgettable adventures and seamless mobility solutions.</p>
          </div>
          <div className="fourth__div2">
            <div className="fourth__div2Cont1">
              <Scene classToggle='fade-in' triggerHook={0.9} reverse={false}>
                <div className="fourth__div2Divs">
                  <span className="fourth__div2Span1"><TypeSpecimen className='fourth__divs2Icons' /> </span>
                  <div className="fourth__div2TextDiv">
                    <span className="fourth__div2Text1">First class services</span>
                    <p className="fourth__div2Text2">Where luxury meets exceptional care, creating unforgettable moments and exceeding your every expectation.</p>
                  </div>
                </div>
              </Scene>
              <Scene classToggle='fade-in' triggerHook={0.9} reverse={false}>
                <div className="fourth__div2Divs">
                  <span className="fourth__div2Span1"><AddRoad className='fourth__divs2Icons' /> </span>
                  <div className="fourth__div2TextDiv">
                    <span className="fourth__div2Text1">24/7 road assistance</span>
                    <p className="fourth__div2Text2">Reliable support when you need it most, keeping you on the move with confidence and peace of mind.</p>
                  </div>
                </div>
              </Scene>
            </div>
            <Scene classToggle='fade-in' triggerHook={0.9} reverse={false}>
              <div className="fourth__div2Cont2">
                <Image className='fourth__image' src={image} alt="image" height={778} width={1500} />
              </div>
            </Scene>
            <div className="fourth__div2Cont3">
              <Scene classToggle='fade-in' triggerHook={0.9} reverse={false}>
                <div className="fourth__div2Divs right">
                  <span className="fourth__div2Span1 iconRight"><Tag className='fourth__divs2Icons' /> </span>
                  <div className="fourth__div2TextDiv">
                    <span className="fourth__div2Text3">Quality at Minimum Expense</span>
                    <p className="fourth__div2Text4">Unlocking affordable brilliance with elevating quality while minimizing costs for maximum value.</p>
                  </div>
                </div>
              </Scene>
              <Scene classToggle='fade-in' triggerHook={0.9} reverse={false}>
                <div className="fourth__div2Divs right">
                  <span className="fourth__div2Span1 iconRight"><LocationCity className='fourth__divs2Icons' /> </span>
                  <div className="fourth__div2TextDiv">
                    <span className="fourth__div2Text3">Free Pick-Up & Drop-Off</span>
                    <p className="fourth__div2Text4">Enjoy free pickup and drop-off services, adding an extra layer of ease to your car rental experience.</p>
                  </div>
                </div>
              </Scene>
            </div>
          </div>
        </div>
      </Controller>
    </div>
  )
}

export default FourthDiv