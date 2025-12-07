const express = require('express');
const router = express.Router();
const {
  getAllPayments,
  getUserPayments,
  getPaymentById,
  createPayment,
  processStripePayment,
  updatePaymentStatus
} = require('../controllers/paymentController');
const { protect, admin } = require('../middleware/auth');

router.get('/', protect, admin, getAllPayments);
router.get('/my-payments', protect, getUserPayments);
router.get('/:id', protect, getPaymentById);
router.post('/', protect, createPayment);
router.post('/stripe', protect, processStripePayment);
router.put('/:id', protect, updatePaymentStatus);

module.exports = router;
