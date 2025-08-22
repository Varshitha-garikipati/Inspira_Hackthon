require('dotenv').config({ path: '../config.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const Crop = require('../models/Crop');
const Investment = require('../models/Investment');

// Sample crop data
const sampleCrops = [
  {
    name: 'Wheat',
    scientificName: 'Triticum aestivum',
    category: 'grains',
    description: 'A cereal grain that is a worldwide staple food. It is the most widely grown crop in the world.',
    growingSeason: 'winter',
    growthDuration: 240,
    waterRequirement: 'medium',
    soilType: ['loam', 'clay'],
    climate: {
      temperature: { min: 10, max: 25, unit: 'celsius' },
      humidity: 'medium',
      rainfall: 'medium'
    },
    nutrients: [
      { name: 'Nitrogen', importance: 'high' },
      { name: 'Phosphorus', importance: 'high' },
      { name: 'Potassium', importance: 'medium' }
    ],
    pests: [
      {
        name: 'Aphids',
        description: 'Small sap-sucking insects',
        controlMethods: ['Natural predators', 'Insecticidal soap', 'Neem oil']
      }
    ],
    diseases: [
      {
        name: 'Rust',
        description: 'Fungal disease affecting leaves and stems',
        symptoms: ['Orange-red pustules', 'Yellow spots'],
        treatment: ['Fungicides', 'Resistant varieties', 'Crop rotation']
      }
    ],
    yield: { average: 3.5, unit: 'tons_per_hectare' },
    marketPrice: { current: 250, currency: 'USD' },
    tips: [
      'Plant in well-drained soil',
      'Ensure adequate nitrogen fertilization',
      'Monitor for rust diseases'
    ]
  },
  {
    name: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    category: 'vegetables',
    description: 'A popular vegetable crop known for its versatility and nutritional value.',
    growingSeason: 'summer',
    growthDuration: 90,
    waterRequirement: 'high',
    soilType: ['loam', 'sandy'],
    climate: {
      temperature: { min: 20, max: 30, unit: 'celsius' },
      humidity: 'medium',
      rainfall: 'medium'
    },
    nutrients: [
      { name: 'Nitrogen', importance: 'medium' },
      { name: 'Phosphorus', importance: 'high' },
      { name: 'Potassium', importance: 'high' }
    ],
    pests: [
      {
        name: 'Tomato Hornworm',
        description: 'Large green caterpillars',
        controlMethods: ['Hand picking', 'Bacillus thuringiensis', 'Natural predators']
      }
    ],
    diseases: [
      {
        name: 'Early Blight',
        description: 'Fungal disease causing leaf spots',
        symptoms: ['Brown spots with concentric rings', 'Yellowing leaves'],
        treatment: ['Fungicides', 'Proper spacing', 'Avoid overhead watering']
      }
    ],
    yield: { average: 25, unit: 'tons_per_hectare' },
    marketPrice: { current: 800, currency: 'USD' },
    tips: [
      'Provide support for indeterminate varieties',
      'Water at the base to avoid leaf diseases',
      'Prune suckers for better fruit production'
    ]
  }
];

// Sample investment data
const sampleInvestments = [
  {
    title: 'Organic Wheat Farm Expansion',
    description: 'Expanding our organic wheat production to meet growing demand for organic grains.',
    category: 'crop_farming',
    amount: 50000,
    minInvestment: 1000,
    maxInvestment: 5000,
    duration: 18,
    expectedReturn: 15,
    riskLevel: 'medium',
    location: {
      country: 'USA',
      state: 'Kansas',
      city: 'Wichita'
    },
    status: 'active',
    milestones: [
      {
        title: 'Land Preparation',
        description: 'Prepare 100 acres for organic certification',
        targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Planting',
        description: 'Plant organic wheat seeds',
        targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
      }
    ],
    tags: ['organic', 'wheat', 'expansion', 'sustainable']
  }
];

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected for seeding');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

// Seed database
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Crop.deleteMany({});
    await Investment.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      fullName: 'Admin User',
      email: 'admin@greenspark.com',
      phoneNumber: '+1234567890',
      password: 'admin123',
      confirmPassword: 'admin123',
      role: 'admin',
      isVerified: true
    });
    console.log('👤 Created admin user:', adminUser.email);

    // Create sample crops
    const crops = await Crop.create(sampleCrops.map(crop => ({
      ...crop,
      createdBy: adminUser._id
    })));
    console.log(`🌾 Created ${crops.length} sample crops`);

    // Create sample investments
    const investments = await Investment.create(sampleInvestments.map(investment => ({
      ...investment,
      createdBy: adminUser._id
    })));
    console.log(`💰 Created ${investments.length} sample investments`);

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📋 Sample Data Created:');
    console.log(`- Admin User: ${adminUser.email} (Password: admin123)`);
    console.log(`- Crops: ${crops.length} entries`);
    console.log(`- Investments: ${investments.length} entries`);
    console.log('\n🔗 You can now login with admin@greenspark.com / admin123');

  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
};

// Run seeding
if (require.main === module) {
  connectDB().then(seedDatabase);
}

module.exports = { seedDatabase };
