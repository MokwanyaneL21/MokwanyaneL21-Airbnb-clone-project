const Reservation = require('../models/Reservation');
const Accommodation = require('../models/Accommodation');

/**
 * @route   GET /api/reservations
 * @desc    Get all reservations (admin view)
 * @access  Private
 */
const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .populate('accommodation', 'title location price images')
      .populate('user', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/reservations/:id
 * @desc    Get a single reservation by ID
 * @access  Private
 */
const getReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('accommodation', 'title location price images')
      .populate('user', 'username email');

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    res.status(200).json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/reservations
 * @desc    Create a new reservation (called from the frontend detail page)
 * @access  Public (guest can book without account)
 */
const createReservation = async (req, res, next) => {
  try {
    const {
      accommodationId,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
    } = req.body;

    // Validate required fields
    if (!accommodationId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please provide accommodationId, checkIn, checkOut, and guests',
      });
    }

    // Fetch accommodation to get fee details
    const accommodation = await Accommodation.findById(accommodationId);
    if (!accommodation) {
      return res.status(404).json({ success: false, message: 'Accommodation not found' });
    }

    // Calculate cost breakdown
    const msPerDay = 1000 * 60 * 60 * 24;
    const totalNights = Math.round((new Date(checkOut) - new Date(checkIn)) / msPerDay);

    if (totalNights <= 0) {
      return res.status(400).json({ success: false, message: 'Check-out must be after check-in' });
    }

    const reservationData = {
      accommodation: accommodationId,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      totalNights,
      nightlyRate:    accommodation.price,
      weeklyDiscount: accommodation.weeklyDiscount || 0,
      cleaningFee:    accommodation.cleaningFee || 0,
      serviceFee:     accommodation.serviceFee || 0,
      occupancyTaxes: accommodation.occupancyTaxes || 0,
    };

    // Attach user if logged in
    if (req.user) reservationData.user = req.user._id;

    const reservation = await Reservation.create(reservationData);

    res.status(201).json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/reservations/:id
 * @desc    Cancel/delete a reservation
 * @access  Private
 */
const deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    await reservation.deleteOne();

    res.status(200).json({ success: true, message: 'Reservation cancelled successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getReservations, getReservation, createReservation, deleteReservation };