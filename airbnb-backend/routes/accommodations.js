const express = require('express');
const router = express.Router();
const {
  getAccommodations,
  getAccommodation,
  createAccommodation,
  updateAccommodation,
  deleteAccommodation,
} = require('../controllers/accommodationController');
const { protect } = require('../middleware/auth');

/**
 * Accommodation routes
 * GET    /api/accommodations          — list all (public, supports ?location= filter)
 * GET    /api/accommodations/:id      — get single (public)
 * POST   /api/accommodations          — create (protected)
 * PUT    /api/accommodations/:id      — update (protected)
 * DELETE /api/accommodations/:id      — delete (protected)
 */
router.get('/', getAccommodations);
router.get('/:id', getAccommodation);
router.post('/', protect, createAccommodation);
router.put('/:id', protect, updateAccommodation);
router.delete('/:id', protect, deleteAccommodation);

module.exports = router;