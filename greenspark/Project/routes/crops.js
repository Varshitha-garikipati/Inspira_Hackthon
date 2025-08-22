const express = require('express');
const router = express.Router();
const Crop = require('../models/Crop');
const { protect, authorize } = require('../middleware/auth');

// @desc    Get all crops
// @route   GET /api/crops
// @access  Public
const getCrops = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;
    
    let query = { isActive: true };
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$text = { $search: search };
    }
    
    const crops = await Crop.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    
    const total = await Crop.countDocuments(query);
    
    res.json({
      crops,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get crops error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single crop
// @route   GET /api/crops/:id
// @access  Public
const getCrop = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    
    if (crop) {
      res.json(crop);
    } else {
      res.status(404).json({ message: 'Crop not found' });
    }
  } catch (error) {
    console.error('Get crop error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new crop
// @route   POST /api/crops
// @access  Private (Admin/Expert)
const createCrop = async (req, res) => {
  try {
    const crop = await Crop.create({
      ...req.body,
      createdBy: req.user._id
    });
    
    res.status(201).json(crop);
  } catch (error) {
    console.error('Create crop error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update crop
// @route   PUT /api/crops/:id
// @access  Private (Admin/Expert)
const updateCrop = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    
    if (!crop) {
      return res.status(404).json({ message: 'Crop not found' });
    }
    
    // Check if user is authorized to update this crop
    if (crop.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this crop' });
    }
    
    const updatedCrop = await Crop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.json(updatedCrop);
  } catch (error) {
    console.error('Update crop error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete crop
// @route   DELETE /api/crops/:id
// @access  Private (Admin/Expert)
const deleteCrop = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    
    if (!crop) {
      return res.status(404).json({ message: 'Crop not found' });
    }
    
    // Check if user is authorized to delete this crop
    if (crop.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this crop' });
    }
    
    await crop.remove();
    
    res.json({ message: 'Crop removed successfully' });
  } catch (error) {
    console.error('Delete crop error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Routes
router.get('/', getCrops);
router.get('/:id', getCrop);
router.post('/', protect, authorize('admin', 'expert'), createCrop);
router.put('/:id', protect, authorize('admin', 'expert'), updateCrop);
router.delete('/:id', protect, authorize('admin', 'expert'), deleteCrop);

module.exports = router;
