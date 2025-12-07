const mongoose = require('mongoose');

const nutritionPlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide plan name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide description']
  },
  category: {
    type: String,
    required: [true, 'Please provide category'],
    enum: ['Weight Loss', 'Muscle Gain', 'Maintenance', 'Vegan', 'Keto', 'Balanced', 'High Protein', 'Low Carb']
  },
  calories: {
    type: Number,
    required: [true, 'Please provide daily calories']
  },
  protein: {
    type: Number,
    required: [true, 'Please provide protein in grams']
  },
  carbs: {
    type: Number,
    required: [true, 'Please provide carbs in grams']
  },
  fats: {
    type: Number,
    required: [true, 'Please provide fats in grams']
  },
  meals: [{
    mealType: {
      type: String,
      enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
      required: true
    },
    name: {
      type: String,
      required: true
    },
    ingredients: [String],
    instructions: String,
    calories: Number,
    protein: Number,
    carbs: Number,
    fats: Number
  }],
  duration: {
    type: Number, // in days
    default: 7
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Moderate', 'Advanced'],
    default: 'Easy'
  },
  image: {
    type: String,
    default: ''
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('NutritionPlan', nutritionPlanSchema);
