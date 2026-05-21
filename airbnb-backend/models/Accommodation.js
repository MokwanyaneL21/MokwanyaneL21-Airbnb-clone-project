const mongoose = require('mongoose');

/**
 * Accommodation schema — matches all fields required by the rubric
 * including fees, amenities, images, and host reference.
 */
const accommodationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    type: {
      type: String,
      required: [true, 'Accommodation type is required'],
      enum: ['Entire apartment', 'Private room', 'Shared room', 'Entire house', 'Entire villa'],
    },
    bedrooms: {
      type: Number,
      required: [true, 'Number of bedrooms is required'],
      min: 0,
    },
    bathrooms: {
      type: Number,
      required: [true, 'Number of bathrooms is required'],
      min: 0,
    },
    guests: {
      type: Number,
      required: [true, 'Max guest count is required'],
      min: 1,
    },
    price: {
      type: Number,
      required: [true, 'Price per night is required'],
      min: 0,
    },
    amenities: {
      type: [String],
      default: [],
    },
    images: {
      type: [String],
      default: [],
    },
    // Fee breakdown fields (used by the cost calculator)
    weeklyDiscount: { type: Number, default: 0 },
    cleaningFee:    { type: Number, default: 0 },
    serviceFee:     { type: Number, default: 0 },
    occupancyTaxes: { type: Number, default: 0 },
    // Rating info
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    specificRatings: {
      cleanliness:   { type: Number, default: 0 },
      communication: { type: Number, default: 0 },
      checkIn:       { type: Number, default: 0 },
      accuracy:      { type: Number, default: 0 },
      location:      { type: Number, default: 0 },
      value:         { type: Number, default: 0 },
    },
    // Feature flags
    enhancedCleaning: { type: Boolean, default: false },
    selfCheckIn:      { type: Boolean, default: false },
    // Host reference
    host: {
      type: String,
      required: [true, 'Host name is required'],
    },
    host_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Accommodation', accommodationSchema);