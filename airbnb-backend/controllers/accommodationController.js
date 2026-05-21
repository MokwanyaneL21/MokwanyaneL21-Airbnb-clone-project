const Accommodation = require('../models/Accommodation');

/**
 * @route   GET /api/accommodations
 * @desc    Get all accommodations, with optional location filter
 * @access  Public
 * @query   location - Filter by location string (case-insensitive)
 */
const getAccommodations = async (req, res, next) => {
  try {
    const query = {};

    // Filter by location if provided in query string
    if (req.query.location) {
      query.location = { $regex: req.query.location, $options: 'i' };
    }

    const accommodations = await Accommodation.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: accommodations.length,
      data: accommodations,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/accommodations/:id
 * @desc    Get a single accommodation by ID
 * @access  Public
 */
const getAccommodation = async (req, res, next) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);

    if (!accommodation) {
      return res.status(404).json({ success: false, message: 'Accommodation not found' });
    }

    res.status(200).json({ success: true, data: accommodation });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/accommodations
 * @desc    Create a new accommodation listing
 * @access  Private (host/admin)
 */
const createAccommodation = async (req, res, next) => {
  try {
    // Attach the logged-in user as the host
    req.body.host_id = req.user._id;
    if (!req.body.host) req.body.host = req.user.username;

    const accommodation = await Accommodation.create(req.body);

    res.status(201).json({ success: true, data: accommodation });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/accommodations/:id
 * @desc    Update an existing accommodation listing
 * @access  Private (host/admin)
 */
const updateAccommodation = async (req, res, next) => {
  try {
    let accommodation = await Accommodation.findById(req.params.id);

    if (!accommodation) {
      return res.status(404).json({ success: false, message: 'Accommodation not found' });
    }

    accommodation = await Accommodation.findByIdAndUpdate(req.params.id, req.body, {
      new: true,           // Return the updated document
      runValidators: true, // Re-run schema validators
    });

    res.status(200).json({ success: true, data: accommodation });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/accommodations/:id
 * @desc    Delete an accommodation listing
 * @access  Private (host/admin)
 */
const deleteAccommodation = async (req, res, next) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);

    if (!accommodation) {
      return res.status(404).json({ success: false, message: 'Accommodation not found' });
    }

    await accommodation.deleteOne();

    res.status(200).json({ success: true, message: 'Accommodation deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAccommodations,
  getAccommodation,
  createAccommodation,
  updateAccommodation,
  deleteAccommodation,
};