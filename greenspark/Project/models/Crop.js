const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Crop name is required'],
    trim: true
  },
  scientificName: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['grains', 'vegetables', 'fruits', 'pulses', 'oilseeds', 'cash_crops', 'other'],
    required: [true, 'Crop category is required']
  },
  description: {
    type: String,
    required: [true, 'Crop description is required']
  },
  growingSeason: {
    type: String,
    enum: ['spring', 'summer', 'autumn', 'winter', 'all_year'],
    required: [true, 'Growing season is required']
  },
  growthDuration: {
    type: Number, // in days
    required: [true, 'Growth duration is required']
  },
  waterRequirement: {
    type: String,
    enum: ['low', 'medium', 'high'],
    required: [true, 'Water requirement is required']
  },
  soilType: [{
    type: String,
    enum: ['clay', 'loam', 'sandy', 'silt', 'chalky', 'peaty']
  }],
  climate: {
    temperature: {
      min: Number,
      max: Number,
      unit: { type: String, default: 'celsius' }
    },
    humidity: {
      type: String,
      enum: ['low', 'medium', 'high']
    },
    rainfall: {
      type: String,
      enum: ['low', 'medium', 'high']
    }
  },
  nutrients: [{
    name: String,
    importance: { type: String, enum: ['low', 'medium', 'high'] }
  }],
  pests: [{
    name: String,
    description: String,
    controlMethods: [String]
  }],
  diseases: [{
    name: String,
    description: String,
    symptoms: [String],
    treatment: [String]
  }],
  yield: {
    average: Number,
    unit: { type: String, default: 'tons_per_hectare' }
  },
  marketPrice: {
    current: Number,
    currency: { type: String, default: 'USD' },
    lastUpdated: { type: Date, default: Date.now }
  },
  images: [{
    url: String,
    caption: String,
    alt: String
  }],
  tips: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for search functionality
cropSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Crop', cropSchema);
