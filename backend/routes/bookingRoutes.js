const express = require('express');
const router = express.Router();
const {
  getAllBookings,
  getUserBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');

router.get('/', protect, admin, getAllBookings);
router.get('/my-bookings', protect, getUserBookings);
router.get('/:id', protect, getBookingById);
router.post('/', protect, createBooking);
router.put('/:id', protect, updateBooking);
router.delete('/:id', protect, deleteBooking);

module.exports = router;
