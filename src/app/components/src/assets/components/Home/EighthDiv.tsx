import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material'
import React from 'react'
import './EighthDiv.css'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Controller, Scene } from '@farmako/react-scrollmagic';


function EighthDiv() {
  return (
    <div className='eighth'>
        <div className="eighth__cont">
            <span className="eighth__title">Have Any Questions?</span>
            <Controller>
                <Scene classToggle='fade-in' triggerHook={0.9} reverse={false}>
                    <div className="eighth__accordions">
                        <div className="eighth__accordionDivs">
                            <div className="eighth__accordion">
                                <Accordion className='accordion'>
                                    <AccordionSummary className='accordion__summary' expandIcon={<ArrowDropDownIcon />}>How do I get started with Car Rental?</AccordionSummary>
                                    <AccordionDetails className='accordion__details'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus enim illum sunt. Eveniet nulla magni quibusdam incidunt, rem at deserunt perferendis, quo ut omnis libero ea. Nam nobis dolore nostrum.</AccordionDetails>
                                </Accordion>
                            </div>
                            <div className="eighth__accordion">
                                <Accordion className='accordion'>
                                    <AccordionSummary className='accordion__summary' expandIcon={<ArrowDropDownIcon />}>Can I rent a car with a debit card?</AccordionSummary>
                                    <AccordionDetails className='accordion__details'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum tempore, obcaecati magni laborum nesciunt eveniet rem quae consequuntur deserunt, tempora eos, porro maiores aut asperiores. Doloribus quaerat eos ex error.</AccordionDetails>
                                </Accordion>
                            </div>
                            <div className="eighth__accordion">
                                <Accordion className='accordion'>
                                    <AccordionSummary className='accordion__summary' expandIcon={<ArrowDropDownIcon />}>What kind of Car Rental do I need?</AccordionSummary>
                                    <AccordionDetails className='accordion__details'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illo cumque ab laboriosam aliquam, tempore deleniti aut quia rerum dolore quam delectus ipsa quasi porro iusto, expedita et beatae, distinctio in.</AccordionDetails>
                                </Accordion>
                            </div>
                        </div>
                        <div className="eighth__accordionDivs">
                        <div className="eighth__accordion">
                                <Accordion className='accordion'>
                                    <AccordionSummary className='accordion__summary' expandIcon={<ArrowDropDownIcon />}>What is a rental car security deposit?</AccordionSummary>
                                    <AccordionDetails className='accordion__details'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto neque nesciunt, quo vitae quia dignissimos quas fuga ad unde nisi accusamus ex fugit ipsa quisquam ab adipisci illum incidunt. Eum.</AccordionDetails>
                                </Accordion>
                            </div>
                            <div className="eighth__accordion">
                                <Accordion className='accordion'>
                                    <AccordionSummary className='accordion__summary' expandIcon={<ArrowDropDownIcon />}>Can I cancel or modify my reservation?</AccordionSummary>
                                    <AccordionDetails className='accordion__details'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut beatae officiis doloremque neque? Aut placeat odio possimus nam vitae, dolorum commodi exercitationem, non officiis iusto ipsum rerum sunt corrupti et!</AccordionDetails>
                                </Accordion>
                            </div>
                            <div className="eighth__accordion">
                                <Accordion className='accordion'>
                                    <AccordionSummary className='accordion__summary' expandIcon={<ArrowDropDownIcon />}>Is it possible to extend my rental period?</AccordionSummary>
                                    <AccordionDetails className='accordion__details'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, exercitationem aliquam blanditiis quasi nobis sint atque hic esse deleniti possimus sapiente dolor necessitatibus assumenda doloribus ut harum sed corrupti saepe!</AccordionDetails>
                                </Accordion>
                            </div>
                        </div>
                    </div>
                </Scene>
            </Controller>
        </div>
    </div>
  )
}

export default EighthDiv