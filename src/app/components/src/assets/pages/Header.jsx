import { Button } from '@mui/material'
import React, { useState } from 'react'
import './Header.css'
import Link  from 'next/link'
import { Close, Menu } from '@mui/icons-material'


function Header() {
  const [toogle, setToogle] = useState(false)

  const handleToogle = () => {
    if (toogle) {
      setToogle(false)
    } else {
      setToogle(true)
    }
  }
  return (
    <div className='header'>
        <div className="header__cont">
            <div className="logo">Car Rental</div>
            <ul className={toogle ? 'header__ul active' : 'header__ul'}>
                <li className="header__li"><Link className='header__link' href='/'>Home</Link></li>
                <li className="header__li"><Link className='header__link' href='/cars'>Cars</Link></li>
                <li className="header__li">Booking</li>
                <li className="header__li">My account</li>
                <li className="header__li">News</li>
            </ul>
            <div className="header__signIn">
                <Button className='header__button'>Sign up</Button>
                <div onClick={() => handleToogle()} className={toogle ? 'header__toggleButton active' : 'header__toggleButton'}>
                  {
                    toogle ? <Close className='header__toogleIcons' /> : <Menu className='header__toogleIcons' />
                  }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Header