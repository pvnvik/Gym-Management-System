const express = require('express');
const router = express.Router();
const {
  getAllNutritionPlans,
  getNutritionPlanById,
  createNutritionPlan,
  updateNutritionPlan,
  deleteNutritionPlan
} = require('../controllers/nutritionController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getAllNutritionPlans);
router.get('/:id', getNutritionPlanById);
router.post('/', protect, admin, createNutritionPlan);
router.put('/:id', protect, admin, updateNutritionPlan);
router.delete('/:id', protect, admin, deleteNutritionPlan);

module.exports = router;
