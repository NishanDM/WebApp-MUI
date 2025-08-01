import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './Contactus.css'

const Contactus = () => {
  return (
    <div>
      <Navbar/>
      <div className="contact-container">
      <form className="contact-form">
        <h2>Contact Us</h2>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <input type="text" placeholder="Subject" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
      <Footer/>
    </div>
  )
}

export default Contactus
