import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Transform Your Body, Transform Your Life</h1>
          <p>Join our premium gym facility with expert trainers and state-of-the-art equipment</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">Get Started</Link>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🏋️</div>
            <h3>Expert Trainers</h3>
            <p>Work with certified professionals who are passionate about your success</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💪</div>
            <h3>Modern Equipment</h3>
            <p>Access to the latest fitness equipment and technology</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Flexible Schedules</h3>
            <p>Book sessions at times that work for you</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Personalized Plans</h3>
            <p>Custom workout plans tailored to your goals</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Your Fitness Journey?</h2>
        <p>Join thousands of satisfied members achieving their fitness goals</p>
        <Link to="/register" className="btn btn-primary">Join Now</Link>
      </section>
    </div>
  );
};

export default HomePage;
