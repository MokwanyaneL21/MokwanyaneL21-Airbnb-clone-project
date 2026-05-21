const mongoose = require('mongoose');

/**
 * Reservation schema — stores booking details linking
 * a user, an accommodation, and selected dates/guests.
 */
const reservationSchema = new mongoose.Schema(
  {
    accommodation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Accommodation',
      required: [true, 'Accommodation reference is required'],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    guestName: { type: String, trim: true },
    guestEmail: { type: String, trim: true },
    checkIn: {
      type: Date,
      required: [true, 'Check-in date is required'],
    },
    checkOut: {
      type: Date,
      required: [true, 'Check-out date is required'],
    },
    guests: {
      type: Number,
      required: [true, 'Guest count is required'],
      min: 1,
    },
    totalNights:    { type: Number },
    nightlyRate:    { type: Number },
    weeklyDiscount: { type: Number, default: 0 },
    cleaningFee:    { type: Number, default: 0 },
    serviceFee:     { type: Number, default: 0 },
    occupancyTaxes: { type: Number, default: 0 },
    totalCost:      { type: Number },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

/**
 * Auto-calculate totalNights and totalCost before saving.
 */
reservationSchema.pre('save', async function () {
  if (this.checkIn && this.checkOut && this.nightlyRate) {
    const msPerDay = 1000 * 60 * 60 * 24;
    this.totalNights = Math.ceil(
      (this.checkOut - this.checkIn) / msPerDay
    );
    this.totalCost =
      this.nightlyRate * this.totalNights -
      (this.weeklyDiscount || 0) +
      (this.cleaningFee || 0) +
      (this.serviceFee || 0) +
      (this.occupancyTaxes || 0);
  }
});
module.exports = mongoose.model('Reservation', reservationSchema);