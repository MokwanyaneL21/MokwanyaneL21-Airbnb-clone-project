/**
 * Seed script — populates the database with sample users and accommodations.
 * Run with: node seed.js
 * Clear with: node seed.js --clear
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Accommodation = require('./models/Accommodation');

dotenv.config();

const users = [
  { username: 'John Doe',  email: 'john@example.com',  password: 'password123', role: 'user' },
  { username: 'Jane Doe',  email: 'jane@example.com',  password: 'password321', role: 'host' },
  { username: 'Admin',     email: 'admin@example.com', password: 'admin123',    role: 'admin' },
];

const accommodations = [
  {
    title: 'Modern Apartment in New York',
    location: 'New York',
    description: 'Stay in the heart of New York City in this stunning modern apartment.',
    type: 'Entire apartment',
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    price: 320,
    amenities: ['wifi', 'kitchen', 'free parking'],
    images: [
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800',
      'https://images.unsplash.com/photo-1522083165195-3424ed129620?w=800',
      'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=800',
      'https://images.unsplash.com/photo-1546436836-07a91091f160?w=800',
      'https://images.unsplash.com/photo-1555109307-f7d9da25c244?w=800',
    ],
    rating: 4.5,
    reviews: 320,
    host: 'Jane Doe',
    weeklyDiscount: 0,
    cleaningFee: 50,
    serviceFee: 50,
    occupancyTaxes: 30,
    selfCheckIn: true,
    enhancedCleaning: true,
    specificRatings: { cleanliness: 4.8, communication: 4.7, checkIn: 4.9, accuracy: 4.6, location: 4.9, value: 4.5 },
  },
  {
    title: 'Cozy Cottage in Cape Town',
    location: 'Cape Town',
    description: 'A beautiful cottage with mountain views just minutes from the beach.',
    type: 'Entire house',
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    price: 180,
    amenities: ['wifi', 'pool', 'kitchen', 'washer'],
    images: [
      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800',
      'https://images.unsplash.com/photo-1576485375217-d6a95e34d043?w=800',
      'https://images.unsplash.com/photo-1563656157432-67560011e209?w=800',
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    ],
    rating: 4.8,
    reviews: 145,
    host: 'Jane Doe',
    weeklyDiscount: 10,
    cleaningFee: 40,
    serviceFee: 35,
    occupancyTaxes: 20,
    selfCheckIn: false,
    enhancedCleaning: true,
    specificRatings: { cleanliness: 4.9, communication: 4.8, checkIn: 4.7, accuracy: 4.9, location: 5.0, value: 4.6 },
  },
  {
    title: 'Luxury Villa in Paris',
    location: 'Paris',
    description: 'An elegant villa steps from the Eiffel Tower with stunning city views.',
    type: 'Entire villa',
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    price: 550,
    amenities: ['wifi', 'kitchen', 'gym', 'concierge'],
    images: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
      'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=800',
      'https://images.unsplash.com/photo-1550340499-a6c60fc8287c?w=800',
      'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?w=800',
    ],
    rating: 4.9,
    reviews: 87,
    host: 'Jane Doe',
    weeklyDiscount: 50,
    cleaningFee: 100,
    serviceFee: 80,
    occupancyTaxes: 60,
    selfCheckIn: true,
    enhancedCleaning: true,
    specificRatings: { cleanliness: 5.0, communication: 4.9, checkIn: 4.8, accuracy: 5.0, location: 5.0, value: 4.7 },
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected for seeding...');

  if (process.argv[2] === '--clear') {
    await User.deleteMany();
    await Accommodation.deleteMany();
    console.log('Database cleared.');
    process.exit(0);
  }

  await User.deleteMany();
  await Accommodation.deleteMany();

  const createdUsers = await User.create(users);
  const hostUser = createdUsers.find((u) => u.role === 'host');

  const accomsWithHost = accommodations.map((a) => ({ ...a, host_id: hostUser._id }));
  await Accommodation.create(accomsWithHost);

  console.log('Seed data inserted:');
  console.log(`  Users: ${createdUsers.length}`);
  console.log(`  Accommodations: ${accomsWithHost.length}`);
  console.log('\nTest credentials:');
  console.log('  Admin:  admin@example.com  / admin123');
  console.log('  Host:   jane@example.com   / password321');
  console.log('  User:   john@example.com   / password123');

  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});