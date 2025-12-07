import React, { useState, useEffect } from 'react';
import { exerciseAPI } from '../services/api';
import Card from '../components/Card';
import './ExerciseListPage.css';

const ExerciseListPage = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ category: '', difficulty: '' });

  useEffect(() => {
    fetchExercises();
  }, [filter]);

  const fetchExercises = async () => {
    try {
      const params = {};
      if (filter.category) params.category = filter.category;
      if (filter.difficulty) params.difficulty = filter.difficulty;

      const response = await exerciseAPI.getAll(params);
      setExercises(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching exercises:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading exercises...</div>;

  return (
    <div className="exercise-list-page">
      <h1>Exercise Library</h1>
      
      <div className="filters">
        <select 
          value={filter.category} 
          onChange={(e) => setFilter({ ...filter, category: e.target.value })}
        >
          <option value="">All Categories</option>
          <option value="Cardio">Cardio</option>
          <option value="Strength">Strength</option>
          <option value="Flexibility">Flexibility</option>
          <option value="Balance">Balance</option>
          <option value="CrossFit">CrossFit</option>
          <option value="Yoga">Yoga</option>
          <option value="Pilates">Pilates</option>
          <option value="HIIT">HIIT</option>
        </select>

        <select 
          value={filter.difficulty} 
          onChange={(e) => setFilter({ ...filter, difficulty: e.target.value })}
        >
          <option value="">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div className="exercises-grid">
        {exercises.length === 0 ? (
          <p>No exercises found. Try adjusting your filters.</p>
        ) : (
          exercises.map((exercise) => (
            <Card key={exercise._id} className="exercise-card">
              <div className="exercise-header">
                <h3>{exercise.name}</h3>
                <span className={`difficulty-badge ${exercise.difficulty.toLowerCase()}`}>
                  {exercise.difficulty}
                </span>
              </div>
              <p className="exercise-category">{exercise.category}</p>
              <p className="exercise-description">{exercise.description}</p>
              <div className="exercise-details">
                <span>⏱️ {exercise.duration} min</span>
                <span>🔥 {exercise.caloriesBurned} cal</span>
              </div>
              {exercise.targetMuscles.length > 0 && (
                <div className="target-muscles">
                  <strong>Target Muscles:</strong> {exercise.targetMuscles.join(', ')}
                </div>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ExerciseListPage;
