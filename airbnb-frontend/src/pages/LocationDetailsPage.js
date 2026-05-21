import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './LocationDetailsPage.css';

/**
 * Location Details Page — full listing view with
 * image gallery, details, and cost calculator.
 */
const LocationDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Reservation form state
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [reserving, setReserving] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [reservationError, setReservationError] = useState('');

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/accommodations/${id}`
        );
        setListing(res.data.data);
      } catch (err) {
        setError('Failed to load listing.');
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  // Calculate number of nights
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut) - new Date(checkIn);
    return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
  };

  // Calculate total cost breakdown
  const calculateCost = () => {
    if (!listing) return {};
    const nights = calculateNights();
    const nightlyTotal = listing.price * nights;
    const discount = listing.weeklyDiscount || 0;
    const cleaning = listing.cleaningFee || 0;
    const service = listing.serviceFee || 0;
    const taxes = listing.occupancyTaxes || 0;
    const total = nightlyTotal - discount + cleaning + service + taxes;
    return { nights, nightlyTotal, discount, cleaning, service, taxes, total };
  };

  const cost = calculateCost();

  const handleReservation = async () => {
    setReservationError('');
    if (!checkIn || !checkOut) {
      setReservationError('Please select check-in and check-out dates.');
      return;
    }
    if (calculateNights() <= 0) {
      setReservationError('Check-out must be after check-in.');
      return;
    }
    setReserving(true);
    try {
      

      await axios.post('http://localhost:5000/api/reservations', {
        accommodationId: id,
        checkIn,
        checkOut,
        guests,
      });
      setReservationSuccess(true);
    } catch (err) {
      setReservationError(
        err.response?.data?.message || 'Failed to make reservation.'
      );
    } finally {
      setReserving(false);
    }
  };

  if (loading) {
    return (
      <div className="details-page">
        <Header />
        <div className="details-loading">Loading listing...</div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="details-page">
        <Header />
        <div className="details-error">
          <h2>Listing not found</h2>
          <button onClick={() => navigate('/locations')} className="btn-back">
            ← Back to listings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Header />
      <main className="details-main">

        {/* ── Heading ── */}
        <div className="details-heading">
          <button className="btn-back" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <h1 className="details-title">{listing.title}</h1>
          <div className="details-subheading">
            <span className="details-rating">
              ★ {listing.rating} · {listing.reviews} reviews
            </span>
            <span className="details-location">📍 {listing.location}</span>
          </div>
        </div>

        {/* ── Image Gallery ── */}
        <div className="image-gallery">
          <div className="gallery-main">
            {listing.images && listing.images[0] ? (
              <img src={listing.images[0]} alt={listing.title}
                onError={(e) => { e.target.src = ''; e.target.style.display='none'; }} />
            ) : (
              <div className="gallery-placeholder">🏠</div>
            )}
          </div>
          <div className="gallery-grid">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="gallery-small">
                {listing.images && listing.images[i] ? (
                  <img src={listing.images[i]} alt={`${listing.title} ${i}`}
                    onError={(e) => { e.target.style.display='none'; }} />
                ) : (
                  <div className="gallery-placeholder small">🏠</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Two Column Layout ── */}
        <div className="details-columns">

          {/* ── Left Column ── */}
          <div className="details-left">

            {/* Accommodation Type */}
            <div className="details-section">
              <h2>{listing.type} hosted by {listing.host}</h2>
              <p className="details-meta">
                {listing.guests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} bathrooms
              </p>
            </div>

            {/* Feature Badges */}
            <div className="details-section badges-row">
              {listing.selfCheckIn && (
                <div className="badge-item">
                  <span>🔑</span>
                  <div>
                    <strong>Self check-in</strong>
                    <p>Check yourself in with the lockbox.</p>
                  </div>
                </div>
              )}
              {listing.enhancedCleaning && (
                <div className="badge-item">
                  <span>✨</span>
                  <div>
                    <strong>Enhanced Clean</strong>
                    <p>Committed to enhanced cleaning process.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="details-section">
              <p className="details-description">{listing.description}</p>
            </div>

            {/* Where you'll sleep */}
            <div className="details-section">
              <h3 className="section-heading">Where you'll sleep</h3>
              <div className="sleep-card">
                <span>🛏</span>
                <div>
                  <strong>Bedroom</strong>
                  <p>{listing.bedrooms} {listing.bedrooms === 1 ? 'bed' : 'beds'}</p>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="details-section">
              <h3 className="section-heading">What this place offers</h3>
              <div className="amenities-grid">
                {listing.amenities.map((amenity) => (
                  <div key={amenity} className="amenity-item">
                    <span>✓</span> {amenity}
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="details-section">
              <h3 className="section-heading">
                ★ {listing.rating} · {listing.reviews} reviews
              </h3>
              <div className="ratings-grid">
                {Object.entries(listing.specificRatings || {}).map(([key, val]) => (
                  <div key={key} className="rating-row">
                    <span className="rating-label">
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                    <div className="rating-bar">
                      <div
                        className="rating-fill"
                        style={{ width: `${(val / 5) * 100}%` }}
                      />
                    </div>
                    <span className="rating-val">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Host Details */}
            <div className="details-section">
              <h3 className="section-heading">Meet your host</h3>
              <div className="host-card">
                <div className="host-avatar">👤</div>
                <div>
                  <strong>{listing.host}</strong>
                  <p>Host · Member since 2020</p>
                </div>
              </div>
            </div>

            {/* House Rules */}
            <div className="details-section">
              <h3 className="section-heading">House rules</h3>
              <ul className="rules-list">
                <li>✓ Check-in: After 3:00 PM</li>
                <li>✓ Checkout: 11:00 AM</li>
                <li>✓ Max {listing.guests} guests</li>
                <li>✗ No smoking</li>
                <li>✗ No pets</li>
                <li>✗ No parties or events</li>
              </ul>
            </div>

            {/* Health & Safety */}
            <div className="details-section">
              <h3 className="section-heading">Health & safety</h3>
              <ul className="rules-list">
                <li>✓ Committed to Airbnb's enhanced cleaning process</li>
                <li>✓ Carbon monoxide alarm</li>
                <li>✓ Smoke alarm</li>
              </ul>
            </div>

            {/* Cancellation Policy */}
            <div className="details-section">
              <h3 className="section-heading">Cancellation policy</h3>
              <p className="details-description">
                Free cancellation for 48 hours. After that, cancel before check-in
                and get a 50% refund, minus the first night and service fee.
              </p>
            </div>
          </div>

          {/* ── Right Column — Cost Calculator ── */}
          <div className="details-right">
            <div className="calculator-card">
              <div className="calculator-header">
                <span className="calc-price">R{listing.price}</span>
                <span className="calc-night"> / night</span>
              </div>

              {/* Date Pickers */}
              <div className="date-grid">
                <div className="date-field">
                  <label>CHECK-IN</label>
                  <input
                    type="date"
                    value={checkIn}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="date-input"
                  />
                </div>
                <div className="date-field">
                  <label>CHECK-OUT</label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn || new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="date-input"
                  />
                </div>
              </div>

              {/* Guest Count */}
              <div className="guests-field">
                <label>GUESTS</label>
                <div className="guests-control">
                  <button
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="guests-btn"
                  >−</button>
                  <span>{guests} guest{guests > 1 ? 's' : ''}</span>
                  <button
                    onClick={() => setGuests(Math.min(listing.guests, guests + 1))}
                    className="guests-btn"
                  >+</button>
                </div>
              </div>

              {/* Cost Breakdown */}
              {cost.nights > 0 && (
                <div className="cost-breakdown">
                  <div className="cost-row">
                    <span>R{listing.price} × {cost.nights} nights</span>
                    <span>R{cost.nightlyTotal}</span>
                  </div>
                  {cost.discount > 0 && (
                    <div className="cost-row discount">
                      <span>Weekly discount</span>
                      <span>−R{cost.discount}</span>
                    </div>
                  )}
                  <div className="cost-row">
                    <span>Cleaning fee</span>
                    <span>R{cost.cleaning}</span>
                  </div>
                  <div className="cost-row">
                    <span>Service fee</span>
                    <span>R{cost.service}</span>
                  </div>
                  <div className="cost-row">
                    <span>Occupancy taxes</span>
                    <span>R{cost.taxes}</span>
                  </div>
                  <div className="cost-row cost-total">
                    <span>Total</span>
                    <span>R{cost.total}</span>
                  </div>
                </div>
              )}

              {/* Feedback */}
              {reservationError && (
                <div className="reservation-error">⚠️ {reservationError}</div>
              )}
              {reservationSuccess && (
                <div className="reservation-success">
                  ✅ Reservation confirmed! Check your listings.
                </div>
              )}

              {/* Reserve Button */}
              {!reservationSuccess && (
                <button
                  className="reserve-btn"
                  onClick={handleReservation}
                  disabled={reserving}
                >
                  {reserving ? 'Reserving...' : 'Reserve'}
                </button>
              )}

              <p className="calc-note">You won't be charged yet</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LocationDetailsPage;