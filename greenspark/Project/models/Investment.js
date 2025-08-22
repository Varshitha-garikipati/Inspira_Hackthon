const mongoose = require('mongoose');

const investmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Investment title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Investment description is required']
  },
  category: {
    type: String,
    enum: ['crop_farming', 'livestock', 'dairy', 'poultry', 'fishery', 'organic_farming', 'technology', 'infrastructure'],
    required: [true, 'Investment category is required']
  },
  amount: {
    required: [true, 'Investment amount is required'],
    min: [100, 'Minimum investment amount is 100'],
    currency: { type: String, default: 'USD' }
  },
  minInvestment: {
    type: Number,
    required: [true, 'Minimum investment amount is required'],
    min: [10, 'Minimum investment amount is 10']
  },
  maxInvestment: {
    type: Number,
    required: [true, 'Maximum investment amount is required']
  },
  duration: {
    type: Number, // in months
    required: [true, 'Investment duration is required'],
    min: [1, 'Minimum duration is 1 month']
  },
  expectedReturn: {
    type: Number, // percentage
    required: [true, 'Expected return is required'],
    min: [0, 'Expected return cannot be negative']
  },
  riskLevel: {
    type: String,
    enum: ['low', 'medium', 'high'],
    required: [true, 'Risk level is required']
  },
  location: {
    country: String,
    state: String,
    city: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'funded', 'completed', 'cancelled'],
    default: 'draft'
  },
  currentFunding: {
    type: Number,
    default: 0
  },
  investors: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    amount: Number,
    investedAt: { type: Date, default: Date.now }
  }],
  documents: [{
    name: String,
    url: String,
    type: String
  }],
  images: [{
    url: String,
    caption: String,
    alt: String
  }],
  milestones: [{
    title: String,
    description: String,
    targetDate: Date,
    isCompleted: { type: Boolean, default: false },
    completedAt: Date
  }],
  updates: [{
    title: String,
    content: String,
    postedAt: { type: Date, default: Date.now },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  tags: [String],
  isFeatured: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: Date
}, {
  timestamps: true
});

// Index for search functionality
investmentSchema.index({ title: 'text', description: 'text', category: 'text' });

// Virtual for funding percentage
investmentSchema.virtual('fundingPercentage').get(function() {
  return Math.round((this.currentFunding / this.amount) * 100);
});

// Virtual for remaining amount
investmentSchema.virtual('remainingAmount').get(function() {
  return this.amount - this.currentFunding;
});

module.exports = mongoose.model('Investment', investmentSchema);
