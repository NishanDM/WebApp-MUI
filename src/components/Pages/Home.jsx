import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './Home.css'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to Our Website</h1>
        <p>
          We provide top-notch services to help you succeed in your journey. Explore our site to learn more!
        </p>
        <a href="/about" className="hero-btn">Learn More</a>
      </div>
    </div>
        <Footer/>
    </div>
  )
}

export default Home
