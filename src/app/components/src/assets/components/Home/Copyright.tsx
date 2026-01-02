import React from 'react'
import './Copyright.css'
import { CopyrightSharp } from '@mui/icons-material'

function Copyright() {
  return (
    <div className='copyright'>
        <div className="copyright__cont">
            <div className="copyright__divs">
                <span className="copyright__copyright"><CopyrightSharp /> Copyright DriverIn by Andrew</span>
            </div>
            <div className="copyright__divs">
                <span className="copyright_spans">Terms and Conditions</span>
                <span className="copyright_spans">Privacy & Policy</span>
            </div>
        </div>
    </div>
  )
}

export default Copyright