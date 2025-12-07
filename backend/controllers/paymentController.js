const Payment = require('../models/Payment');
const User = require('../models/User');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private/Admin
exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find({})
      .populate('user', 'name email')
      .sort('-createdAt');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching payments', error: error.message });
  }
};

// @desc    Get user payments
// @route   GET /api/payments/my-payments
// @access  Private
exports.getUserPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id }).sort('-createdAt');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching payments', error: error.message });
  }
};

// @desc    Get payment by ID
// @route   GET /api/payments/:id
// @access  Private
exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate('user', 'name email');

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Check authorization
    if (payment.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this payment' });
    }

    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching payment', error: error.message });
  }
};

// @desc    Create payment
// @route   POST /api/payments
// @access  Private
exports.createPayment = async (req, res) => {
  try {
    const { amount, paymentType, paymentMethod, membershipDuration, description } = req.body;

    const payment = await Payment.create({
      user: req.user._id,
      amount,
      paymentType,
      paymentMethod,
      membershipDuration,
      description,
      transactionId: `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`
    });

    // If payment is for membership, update user membership
    if (paymentType === 'membership') {
      const user = await User.findById(req.user._id);
      user.membershipStatus = 'active';
      
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + (membershipDuration || 1));
      user.membershipExpiry = expiryDate;
      
      await user.save();
    }

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Error creating payment', error: error.message });
  }
};

// @desc    Process Stripe payment
// @route   POST /api/payments/stripe
// @access  Private
exports.processStripePayment = async (req, res) => {
  try {
    const { amount, paymentType, membershipDuration, description } = req.body;

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Convert to cents
      currency: 'usd',
      metadata: {
        userId: req.user._id.toString(),
        paymentType,
        membershipDuration: membershipDuration?.toString() || '1'
      }
    });

    // Create payment record
    const payment = await Payment.create({
      user: req.user._id,
      amount,
      paymentType,
      paymentMethod: 'card',
      membershipDuration,
      description,
      transactionId: paymentIntent.id,
      status: 'pending'
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentId: payment._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Error processing payment', error: error.message });
  }
};

// @desc    Update payment status
// @route   PUT /api/payments/:id
// @access  Private
exports.updatePaymentStatus = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    payment.status = req.body.status || payment.status;

    // If payment is completed and is for membership, update user
    if (payment.status === 'completed' && payment.paymentType === 'membership') {
      const user = await User.findById(payment.user);
      user.membershipStatus = 'active';
      
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + (payment.membershipDuration || 1));
      user.membershipExpiry = expiryDate;
      
      await user.save();
    }

    const updatedPayment = await payment.save();
    res.json(updatedPayment);
  } catch (error) {
    res.status(500).json({ message: 'Error updating payment', error: error.message });
  }
};
