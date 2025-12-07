const NutritionPlan = require('../models/NutritionPlan');

// @desc    Get all nutrition plans
// @route   GET /api/nutrition
// @access  Public
exports.getAllNutritionPlans = async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    let query = {};

    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;

    const plans = await NutritionPlan.find(query).populate('createdBy', 'name');
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching nutrition plans', error: error.message });
  }
};

// @desc    Get nutrition plan by ID
// @route   GET /api/nutrition/:id
// @access  Public
exports.getNutritionPlanById = async (req, res) => {
  try {
    const plan = await NutritionPlan.findById(req.params.id).populate('createdBy', 'name email');
    if (!plan) {
      return res.status(404).json({ message: 'Nutrition plan not found' });
    }
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching nutrition plan', error: error.message });
  }
};

// @desc    Create nutrition plan
// @route   POST /api/nutrition
// @access  Private/Admin
exports.createNutritionPlan = async (req, res) => {
  try {
    const plan = await NutritionPlan.create({
      ...req.body,
      createdBy: req.user._id
    });
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Error creating nutrition plan', error: error.message });
  }
};

// @desc    Update nutrition plan
// @route   PUT /api/nutrition/:id
// @access  Private/Admin
exports.updateNutritionPlan = async (req, res) => {
  try {
    const plan = await NutritionPlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!plan) {
      return res.status(404).json({ message: 'Nutrition plan not found' });
    }

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Error updating nutrition plan', error: error.message });
  }
};

// @desc    Delete nutrition plan
// @route   DELETE /api/nutrition/:id
// @access  Private/Admin
exports.deleteNutritionPlan = async (req, res) => {
  try {
    const plan = await NutritionPlan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Nutrition plan not found' });
    }

    await plan.deleteOne();
    res.json({ message: 'Nutrition plan removed' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting nutrition plan', error: error.message });
  }
};
