const express = require('express');
const router = express.Router();
const Investment = require('../models/Investment');
const { protect, authorize } = require('../middleware/auth');

// @desc    Get all investments
// @route   GET /api/investments
// @access  Public
const getInvestments = async (req, res) => {
  try {
    const { category, status, search, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    if (category) {
      query.category = category;
    }
    
    if (status) {
      query.status = status;
    }
    
    if (search) {
      query.$text = { $search: search };
    }
    
    const investments = await Investment.find(query)
      .populate('createdBy', 'fullName email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    
    const total = await Investment.countDocuments(query);
    
    res.json({
      investments,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get investments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single investment
// @route   GET /api/investments/:id
// @access  Public
const getInvestment = async (req, res) => {
  try {
    const investment = await Investment.findById(req.params.id)
      .populate('createdBy', 'fullName email phoneNumber')
      .populate('investors.user', 'fullName email');
    
    if (investment) {
      res.json(investment);
    } else {
      res.status(404).json({ message: 'Investment not found' });
    }
  } catch (error) {
    console.error('Get investment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new investment
// @route   POST /api/investments
// @access  Private (Farmer/Admin)
const createInvestment = async (req, res) => {
  try {
    const investment = await Investment.create({
      ...req.body,
      createdBy: req.user._id,
      status: 'draft'
    });
    
    res.status(201).json(investment);
  } catch (error) {
    console.error('Create investment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update investment
// @route   PUT /api/investments/:id
// @access  Private (Owner/Admin)
const updateInvestment = async (req, res) => {
  try {
    const investment = await Investment.findById(req.params.id);
    
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    
    // Check if user is authorized to update this investment
    if (investment.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this investment' });
    }
    
    const updatedInvestment = await Investment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.json(updatedInvestment);
  } catch (error) {
    console.error('Update investment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete investment
// @route   DELETE /api/investments/:id
// @access  Private (Owner/Admin)
const deleteInvestment = async (req, res) => {
  try {
    const investment = await Investment.findById(req.params.id);
    
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    
    // Check if user is authorized to delete this investment
    if (investment.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this investment' });
    }
    
    await investment.remove();
    
    res.json({ message: 'Investment removed successfully' });
  } catch (error) {
    console.error('Delete investment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Invest in an investment
// @route   POST /api/investments/:id/invest
// @access  Private
const investInProject = async (req, res) => {
  try {
    const { amount } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Valid investment amount is required' });
    }
    
    const investment = await Investment.findById(req.params.id);
    
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    
    if (investment.status !== 'active') {
      return res.status(400).json({ message: 'Investment is not active for funding' });
    }
    
    if (amount < investment.minInvestment) {
      return res.status(400).json({ message: `Minimum investment amount is ${investment.minInvestment}` });
    }
    
    if (amount > investment.maxInvestment) {
      return res.status(400).json({ message: `Maximum investment amount is ${investment.maxInvestment}` });
    }
    
    // Check if user has already invested
    const existingInvestment = investment.investors.find(
      inv => inv.user.toString() === req.user._id.toString()
    );
    
    if (existingInvestment) {
      return res.status(400).json({ message: 'You have already invested in this project' });
    }
    
    // Add investment
    investment.investors.push({
      user: req.user._id,
      amount: amount
    });
    
    investment.currentFunding += amount;
    
    // Check if fully funded
    if (investment.currentFunding >= investment.amount) {
      investment.status = 'funded';
    }
    
    await investment.save();
    
    res.json({ message: 'Investment successful', investment });
  } catch (error) {
    console.error('Invest error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user's investments
// @route   GET /api/investments/my-investments
// @access  Private
const getMyInvestments = async (req, res) => {
  try {
    const investments = await Investment.find({
      'investors.user': req.user._id
    }).populate('createdBy', 'fullName email');
    
    res.json(investments);
  } catch (error) {
    console.error('Get my investments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Routes
router.get('/', getInvestments);
router.get('/my-investments', protect, getMyInvestments);
router.get('/:id', getInvestment);
router.post('/', protect, authorize('farmer', 'admin'), createInvestment);
router.put('/:id', protect, authorize('farmer', 'admin'), updateInvestment);
router.delete('/:id', protect, authorize('farmer', 'admin'), deleteInvestment);
router.post('/:id/invest', protect, investInProject);

module.exports = router;
