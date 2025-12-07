const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide exercise name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide description']
  },
  category: {
    type: String,
    required: [true, 'Please provide category'],
    enum: ['Cardio', 'Strength', 'Flexibility', 'Balance', 'CrossFit', 'Yoga', 'Pilates', 'HIIT', 'Other']
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  duration: {
    type: Number,
    required: [true, 'Please provide duration in minutes']
  },
  caloriesBurned: {
    type: Number,
    default: 0
  },
  equipment: {
    type: [String],
    default: []
  },
  instructions: {
    type: [String],
    default: []
  },
  image: {
    type: String,
    default: ''
  },
  videoUrl: {
    type: String,
    default: ''
  },
  targetMuscles: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Exercise', exerciseSchema);
