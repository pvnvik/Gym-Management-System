import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>Your premier fitness destination for achieving your health goals.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/exercises">Exercises</a></li>
            <li><a href="/trainers">Trainers</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@gymsystem.com</p>
          <p>Phone: (555) 123-4567</p>
          <p>Address: 123 Fitness St, Health City</p>
        </div>
        
        <div className="footer-section">
          <h3>Hours</h3>
          <p>Mon-Fri: 6:00 AM - 10:00 PM</p>
          <p>Sat-Sun: 7:00 AM - 8:00 PM</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Gym Management System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
