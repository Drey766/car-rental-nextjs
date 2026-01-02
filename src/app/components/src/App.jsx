import { useState } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './assets/pages/Home'
import { ParallaxProvider } from 'react-scroll-parallax'
import CarDetails from './assets/pages/CarDetails'
import Cars from './assets/pages/Cars'

function App() {

  return (
    <>
      <ParallaxProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/cardetails" element={<CarDetails />} />
          </Routes>
        </Router>
      </ParallaxProvider>
    </>
  )
}

export default App
