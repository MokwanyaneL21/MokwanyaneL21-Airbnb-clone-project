import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './LocationPage.css';

/**
 * Location Page — displays filtered accommodation cards
 * with image, details, rating, and price.
 */
const LocationPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const locationQuery = searchParams.get('location') || '';

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      try {
        const url = locationQuery
          ? `http://localhost:5000/api/accommodations?location=${encodeURIComponent(locationQuery)}`
          : 'http://localhost:5000/api/accommodations';
        const res = await axios.get(url);
        setListings(res.data.data);
      } catch (err) {
        setError('Failed to load listings. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [locationQuery]);

  // Render star rating
  const renderStars = (rating) => {
    return '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
  };

  return (
    <div className="location-page">
      <Header />

      <main className="location-main">
        {/* Heading */}
        <div className="location-heading">
          <h1>
            {loading ? 'Loading...' : `${listings.length} stays${locationQuery ? ` in ${locationQuery}` : ''}`}
          </h1>
          <p className="location-subheading">
            {locationQuery
              ? `Showing results for "${locationQuery}"`
              : 'Showing all available stays'}
          </p>
        </div>

        {/* Error */}
        {error && <div className="error-banner">⚠️ {error}</div>}

        {/* Loading */}
        {loading && (
          <div className="loading-grid">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-image" />
                <div className="skeleton-text" />
                <div className="skeleton-text short" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && listings.length === 0 && (
          <div className="empty-state">
            <span>🔍</span>
            <h3>No stays found</h3>
            <p>Try searching for a different location.</p>
            <button
              className="btn-primary"
              onClick={() => navigate('/locations')}
            >
              View all stays
            </button>
          </div>
        )}

        {/* Listing Cards */}
        <div className="location-cards">
          {listings.map((listing) => (
            <div
              key={listing._id}
              className="location-card"
              onClick={() => navigate(`/locations/${listing._id}`)}
            >
              {/* Image */}
              <div className="card-image">
                {listing.images && listing.images.length > 0 ? (
                  <img
                    src={listing.images[0]}
                    alt={listing.title}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <div className="card-image-placeholder">🏠</div>
                )}
                <span className="card-type">{listing.type}</span>
              </div>

              {/* Details */}
              <div className="card-details">
                <div className="card-header">
                  <h3 className="card-title">{listing.title}</h3>
                  <div className="card-rating">
                    <span className="stars">{renderStars(listing.rating)}</span>
                    <span className="rating-number">{listing.rating}</span>
                    <span className="reviews">({listing.reviews} reviews)</span>
                  </div>
                </div>

                <p className="card-location">📍 {listing.location}</p>

                <div className="card-amenities">
                  {listing.amenities.slice(0, 3).map((amenity) => (
                    <span key={amenity} className="amenity-tag">{amenity}</span>
                  ))}
                </div>

                <div className="card-meta">
                  <span>🛏 {listing.bedrooms} beds</span>
                  <span>🛁 {listing.bathrooms} baths</span>
                  <span>👥 {listing.guests} guests</span>
                </div>

                <div className="card-price">
                  <span className="price-amount">R{listing.price}</span>
                  <span className="price-night"> / night</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LocationPage;