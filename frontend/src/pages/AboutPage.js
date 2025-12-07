import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About Our Gym</h1>
        <p>Your partner in achieving fitness excellence</p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            At Gym Management System, we are dedicated to helping our members achieve their fitness goals
            through expert guidance, state-of-the-art facilities, and a supportive community. We believe
            that fitness is not just about physical transformation, but also about building confidence,
            discipline, and a healthier lifestyle.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2020, we started with a simple vision: to create a fitness center that goes beyond
            just equipment and weights. We wanted to build a community where everyone, from beginners to
            advanced athletes, feels welcome and supported in their fitness journey.
          </p>
        </div>

        <div className="about-section">
          <h2>What We Offer</h2>
          <div className="offerings-grid">
            <div className="offering">
              <h3>Personal Training</h3>
              <p>One-on-one sessions with certified trainers</p>
            </div>
            <div className="offering">
              <h3>Group Classes</h3>
              <p>Energetic group fitness sessions for all levels</p>
            </div>
            <div className="offering">
              <h3>Nutrition Guidance</h3>
              <p>Expert advice on diet and nutrition</p>
            </div>
            <div className="offering">
              <h3>Flexible Membership</h3>
              <p>Plans that fit your schedule and budget</p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Our Facilities</h2>
          <ul className="facilities-list">
            <li>Modern cardio equipment</li>
            <li>Free weights and resistance machines</li>
            <li>Functional training area</li>
            <li>Group exercise studio</li>
            <li>Locker rooms and showers</li>
            <li>Juice bar and lounge area</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
