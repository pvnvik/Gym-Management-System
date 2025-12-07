import React, { useState, useEffect } from 'react';
import { trainerAPI } from '../services/api';
import Card from '../components/Card';
import './TrainerListPage.css';

const TrainerListPage = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const response = await trainerAPI.getAll();
      setTrainers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching trainers:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading trainers...</div>;

  return (
    <div className="trainer-list-page">
      <h1>Our Expert Trainers</h1>
      <p className="page-subtitle">Meet our certified professionals who will guide you on your fitness journey</p>
      
      <div className="trainers-grid">
        {trainers.length === 0 ? (
          <p>No trainers available at the moment.</p>
        ) : (
          trainers.map((trainer) => (
            <Card key={trainer._id} className="trainer-card">
              <div className="trainer-image">
                {trainer.image ? (
                  <img src={trainer.image} alt={trainer.name} />
                ) : (
                  <div className="trainer-placeholder">👤</div>
                )}
              </div>
              <h3>{trainer.name}</h3>
              <div className="trainer-rating">
                ⭐ {trainer.rating.toFixed(1)} / 5.0
              </div>
              <div className="trainer-experience">
                📅 {trainer.experience} years experience
              </div>
              <div className="trainer-specialization">
                <strong>Specializations:</strong>
                <div className="specialization-tags">
                  {trainer.specialization.map((spec, index) => (
                    <span key={index} className="spec-tag">{spec}</span>
                  ))}
                </div>
              </div>
              {trainer.bio && (
                <p className="trainer-bio">{trainer.bio}</p>
              )}
              <div className="trainer-contact">
                <p>📧 {trainer.email}</p>
                <p>📱 {trainer.phone}</p>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default TrainerListPage;
