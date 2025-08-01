import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './Register.css'


const Register = () => {
  return (
    <div>
      <Navbar/>
      <div className="register-container">
      <form className="register-form">
        <h2>Register</h2>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <input type="password" placeholder="Confirm Password" required />
        <button type="submit">Register</button>
      </form>
    </div>

      <Footer/>
    </div>
  )
}

export default Register
