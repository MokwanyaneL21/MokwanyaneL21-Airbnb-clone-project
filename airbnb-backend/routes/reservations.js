const express = require('express');
const router = express.Router();
const {
  getReservations,
  getReservation,
  createReservation,
  deleteReservation,
} = require('../controllers/reservationController');
const { protect } = require('../middleware/auth');

/**
 * Reservation routes
 * GET    /api/reservations      — list all reservations (protected)
 * GET    /api/reservations/:id  — get single reservation (protected)
 * POST   /api/reservations      — create reservation (public — guests can book)
 * DELETE /api/reservations/:id  — cancel reservation (protected)
 */
router.get('/', protect, getReservations);
router.get('/:id', protect, getReservation);
router.post('/', createReservation);        // Public so frontend users can book
router.delete('/:id', protect, deleteReservation);

module.exports = router;