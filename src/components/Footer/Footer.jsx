import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Siri Enterprises. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
