import React, { useState, useEffect } from 'react';
import { nutritionAPI } from '../services/api';
import Card from '../components/Card';
import './NutritionPage.css';

const NutritionPage = () => {
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ category: '', difficulty: '' });

  useEffect(() => {
    fetchPlans();
  }, [filter]);

  const fetchPlans = async () => {
    try {
      const params = {};
      if (filter.category) params.category = filter.category;
      if (filter.difficulty) params.difficulty = filter.difficulty;

      const response = await nutritionAPI.getAll(params);
      setPlans(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching nutrition plans:', error);
      setLoading(false);
    }
  };

  const viewPlanDetails = async (planId) => {
    try {
      const response = await nutritionAPI.getById(planId);
      setSelectedPlan(response.data);
    } catch (error) {
      console.error('Error fetching plan details:', error);
    }
  };

  if (loading) return <div className="loading">Loading nutrition plans...</div>;

  return (
    <div className="nutrition-page">
      <h1>Nutrition Plans</h1>
      <p className="page-subtitle">Discover meal plans tailored to your fitness goals</p>

      {!selectedPlan ? (
        <>
          <div className="filters">
            <select 
              value={filter.category} 
              onChange={(e) => setFilter({ ...filter, category: e.target.value })}
            >
              <option value="">All Categories</option>
              <option value="Weight Loss">Weight Loss</option>
              <option value="Muscle Gain">Muscle Gain</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Vegan">Vegan</option>
              <option value="Keto">Keto</option>
              <option value="Balanced">Balanced</option>
              <option value="High Protein">High Protein</option>
              <option value="Low Carb">Low Carb</option>
            </select>

            <select 
              value={filter.difficulty} 
              onChange={(e) => setFilter({ ...filter, difficulty: e.target.value })}
            >
              <option value="">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="plans-grid">
            {plans.length === 0 ? (
              <p>No nutrition plans found. Try adjusting your filters.</p>
            ) : (
              plans.map((plan) => (
                <Card key={plan._id} className="nutrition-card">
                  <div className="plan-header">
                    <h3>{plan.name}</h3>
                    <span className={`difficulty-badge ${plan.difficulty.toLowerCase()}`}>
                      {plan.difficulty}
                    </span>
                  </div>
                  <p className="plan-category">{plan.category}</p>
                  <p className="plan-description">{plan.description}</p>
                  
                  <div className="macros-summary">
                    <div className="macro-item">
                      <span className="macro-label">Calories</span>
                      <span className="macro-value">{plan.calories}</span>
                    </div>
                    <div className="macro-item">
                      <span className="macro-label">Protein</span>
                      <span className="macro-value">{plan.protein}g</span>
                    </div>
                    <div className="macro-item">
                      <span className="macro-label">Carbs</span>
                      <span className="macro-value">{plan.carbs}g</span>
                    </div>
                    <div className="macro-item">
                      <span className="macro-label">Fats</span>
                      <span className="macro-value">{plan.fats}g</span>
                    </div>
                  </div>

                  <div className="plan-info">
                    <span>📅 {plan.duration} days</span>
                    <span>🍽️ {plan.meals?.length || 0} meals/day</span>
                  </div>

                  <button 
                    className="btn btn-primary btn-small"
                    onClick={() => viewPlanDetails(plan._id)}
                  >
                    View Details
                  </button>
                </Card>
              ))
            )}
          </div>
        </>
      ) : (
        <div className="plan-details">
          <button 
            className="btn btn-secondary"
            onClick={() => setSelectedPlan(null)}
          >
            ← Back to Plans
          </button>

          <Card className="detail-card">
            <h2>{selectedPlan.name}</h2>
            <p className="plan-category">{selectedPlan.category}</p>
            <p className="plan-description">{selectedPlan.description}</p>

            <div className="macros-detail">
              <h3>Daily Macros</h3>
              <div className="macros-grid">
                <div className="macro-box">
                  <div className="macro-icon">🔥</div>
                  <div className="macro-info">
                    <span className="macro-label">Calories</span>
                    <span className="macro-value">{selectedPlan.calories}</span>
                  </div>
                </div>
                <div className="macro-box">
                  <div className="macro-icon">🥩</div>
                  <div className="macro-info">
                    <span className="macro-label">Protein</span>
                    <span className="macro-value">{selectedPlan.protein}g</span>
                  </div>
                </div>
                <div className="macro-box">
                  <div className="macro-icon">🍞</div>
                  <div className="macro-info">
                    <span className="macro-label">Carbs</span>
                    <span className="macro-value">{selectedPlan.carbs}g</span>
                  </div>
                </div>
                <div className="macro-box">
                  <div className="macro-icon">🥑</div>
                  <div className="macro-info">
                    <span className="macro-label">Fats</span>
                    <span className="macro-value">{selectedPlan.fats}g</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="meals-section">
              <h3>Meal Plan ({selectedPlan.duration} days)</h3>
              {selectedPlan.meals && selectedPlan.meals.length > 0 ? (
                <div className="meals-list">
                  {selectedPlan.meals.map((meal, index) => (
                    <div key={index} className="meal-item">
                      <div className="meal-header">
                        <h4>{meal.mealType}: {meal.name}</h4>
                        <span className="meal-calories">{meal.calories} cal</span>
                      </div>
                      
                      {meal.ingredients && meal.ingredients.length > 0 && (
                        <div className="meal-ingredients">
                          <strong>Ingredients:</strong>
                          <ul>
                            {meal.ingredients.map((ingredient, i) => (
                              <li key={i}>{ingredient}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {meal.instructions && (
                        <div className="meal-instructions">
                          <strong>Instructions:</strong>
                          <p>{meal.instructions}</p>
                        </div>
                      )}

                      <div className="meal-macros">
                        <span>P: {meal.protein}g</span>
                        <span>C: {meal.carbs}g</span>
                        <span>F: {meal.fats}g</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No meal details available.</p>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default NutritionPage;
