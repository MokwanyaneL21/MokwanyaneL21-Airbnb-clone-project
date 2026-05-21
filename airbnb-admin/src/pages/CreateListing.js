import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import './ListingForm.css';

/**
 * CreateListing — form to create a new property listing.
 * Includes full validation and error messages.
 */
const CreateListing = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    description: '',
    type: 'Entire apartment',
    bedrooms: '',
    bathrooms: '',
    guests: '',
    price: '',
    amenities: '',
    weeklyDiscount: '',
    cleaningFee: '',
    serviceFee: '',
    occupancyTaxes: '',
    selfCheckIn: false,
    enhancedCleaning: false,
  });

  // Validate all required fields
  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.bedrooms) newErrors.bedrooms = 'Bedrooms is required';
    if (!formData.bathrooms) newErrors.bathrooms = 'Bathrooms is required';
    if (!formData.guests) newErrors.guests = 'Guests is required';
    if (!formData.price) newErrors.price = 'Price is required';
    else if (Number(formData.price) <= 0) newErrors.price = 'Price must be greater than 0';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      // Convert amenities string to array
      const amenitiesArray = formData.amenities
        ? formData.amenities.split(',').map((a) => a.trim()).filter(Boolean)
        : [];

      await axios.post('http://localhost:5000/api/accommodations', {
        ...formData,
        amenities: amenitiesArray,
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        guests: Number(formData.guests),
        price: Number(formData.price),
        weeklyDiscount: Number(formData.weeklyDiscount) || 0,
        cleaningFee: Number(formData.cleaningFee) || 0,
        serviceFee: Number(formData.serviceFee) || 0,
        occupancyTaxes: Number(formData.occupancyTaxes) || 0,
      });

      navigate('/listings');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <Header />
      <main className="form-main">
        <div className="form-container">
          <div className="form-header">
            <h1>Create New Listing</h1>
            <p>Fill in the details for your new property</p>
          </div>

          {error && <div className="error-banner">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="listing-form">

            {/* ── Basic Info ── */}
            <div className="form-section">
              <h2 className="form-section-title">Basic Information</h2>

              <div className="form-group">
                <label className="form-label">Title *</label>
                <input type="text" name="title" value={formData.title}
                  onChange={handleChange}
                  className={`form-input ${errors.title ? 'input-error' : ''}`}
                  placeholder="e.g. Modern Apartment in New York" />
                {errors.title && <span className="field-error">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Location *</label>
                <input type="text" name="location" value={formData.location}
                  onChange={handleChange}
                  className={`form-input ${errors.location ? 'input-error' : ''}`}
                  placeholder="e.g. New York" />
                {errors.location && <span className="field-error">{errors.location}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea name="description" value={formData.description}
                  onChange={handleChange} rows={4}
                  className={`form-input ${errors.description ? 'input-error' : ''}`}
                  placeholder="Describe your property..." />
                {errors.description && <span className="field-error">{errors.description}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Property Type *</label>
                <select name="type" value={formData.type}
                  onChange={handleChange} className="form-input">
                  <option>Entire apartment</option>
                  <option>Private room</option>
                  <option>Shared room</option>
                  <option>Entire house</option>
                  <option>Entire villa</option>
                </select>
              </div>
            </div>

            {/* ── Capacity ── */}
            <div className="form-section">
              <h2 className="form-section-title">Capacity</h2>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Bedrooms *</label>
                  <input type="number" name="bedrooms" value={formData.bedrooms}
                    onChange={handleChange} min="0"
                    className={`form-input ${errors.bedrooms ? 'input-error' : ''}`}
                    placeholder="2" />
                  {errors.bedrooms && <span className="field-error">{errors.bedrooms}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Bathrooms *</label>
                  <input type="number" name="bathrooms" value={formData.bathrooms}
                    onChange={handleChange} min="0"
                    className={`form-input ${errors.bathrooms ? 'input-error' : ''}`}
                    placeholder="1" />
                  {errors.bathrooms && <span className="field-error">{errors.bathrooms}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Max Guests *</label>
                  <input type="number" name="guests" value={formData.guests}
                    onChange={handleChange} min="1"
                    className={`form-input ${errors.guests ? 'input-error' : ''}`}
                    placeholder="4" />
                  {errors.guests && <span className="field-error">{errors.guests}</span>}
                </div>
              </div>
            </div>

            {/* ── Pricing ── */}
            <div className="form-section">
              <h2 className="form-section-title">Pricing</h2>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price per night ($) *</label>
                  <input type="number" name="price" value={formData.price}
                    onChange={handleChange} min="0"
                    className={`form-input ${errors.price ? 'input-error' : ''}`}
                    placeholder="120" />
                  {errors.price && <span className="field-error">{errors.price}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Weekly Discount ($)</label>
                  <input type="number" name="weeklyDiscount" value={formData.weeklyDiscount}
                    onChange={handleChange} min="0"
                    className="form-input" placeholder="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Cleaning Fee ($)</label>
                  <input type="number" name="cleaningFee" value={formData.cleaningFee}
                    onChange={handleChange} min="0"
                    className="form-input" placeholder="50" />
                </div>
                <div className="form-group">
                  <label className="form-label">Service Fee ($)</label>
                  <input type="number" name="serviceFee" value={formData.serviceFee}
                    onChange={handleChange} min="0"
                    className="form-input" placeholder="30" />
                </div>
                <div className="form-group">
                  <label className="form-label">Occupancy Taxes ($)</label>
                  <input type="number" name="occupancyTaxes" value={formData.occupancyTaxes}
                    onChange={handleChange} min="0"
                    className="form-input" placeholder="20" />
                </div>
              </div>
            </div>

            {/* ── Amenities ── */}
            <div className="form-section">
              <h2 className="form-section-title">Amenities</h2>
              <div className="form-group">
                <label className="form-label">Amenities (comma separated)</label>
                <input type="text" name="amenities" value={formData.amenities}
                  onChange={handleChange} className="form-input"
                  placeholder="wifi, kitchen, free parking, pool" />
              </div>

              <div className="form-checkboxes">
                <label className="checkbox-label">
                  <input type="checkbox" name="selfCheckIn"
                    checked={formData.selfCheckIn} onChange={handleChange} />
                  Self Check-in
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" name="enhancedCleaning"
                    checked={formData.enhancedCleaning} onChange={handleChange} />
                  Enhanced Cleaning
                </label>
              </div>
            </div>

            {/* ── Actions ── */}
            <div className="form-actions">
              <button type="button" className="btn-secondary"
                onClick={() => navigate('/listings')}>
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Creating...' : 'Create Listing'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CreateListing;
