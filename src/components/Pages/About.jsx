import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './About.css'

function About() {
  return (
    <div>
      <Navbar />
      <div className="about-container">
      <div className="about-content">
        <h2>About Us</h2>
        <p>
          Welcome to our website! We are dedicated to delivering high-quality services and creating exceptional digital experiences. 
        </p>
        <p>
          Our team is passionate about innovation, customer satisfaction, and continuous improvement. Whether you're a client or a visitor, we're here to help you succeed.
        </p>
        <p>
          Thank you for choosing us!
        </p>
      </div>
    </div>
      <Footer />
    </div>
  )
}

export default About
