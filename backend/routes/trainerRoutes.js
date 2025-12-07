const express = require('express');
const router = express.Router();
const {
  getAllTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer
} = require('../controllers/trainerController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getAllTrainers);
router.get('/:id', getTrainerById);
router.post('/', protect, admin, createTrainer);
router.put('/:id', protect, admin, updateTrainer);
router.delete('/:id', protect, admin, deleteTrainer);

module.exports = router;
